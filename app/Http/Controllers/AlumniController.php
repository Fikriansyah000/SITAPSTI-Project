<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Alumni;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class AlumniController extends Controller
{
    /**
     * Display alumni list (public-facing).
     */
    public function index(Request $request): Response
    {
        $query = User::with('alumni')
            ->where('role', 'alumni')
            ->where('status_aktif', 1);

        // Search
        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('nama_lengkap', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        // Filter by angkatan
        if ($angkatan = $request->input('angkatan')) {
            $query->where('angkatan', $angkatan);
        }

        $alumni = $query->orderBy('angkatan', 'desc')
            ->paginate(12)
            ->through(fn ($user) => [
                'user_id' => $user->user_id,
                'nama_lengkap' => $user->nama_lengkap,
                'email' => $user->email,
                'angkatan' => $user->angkatan,
                'nomor_telepon' => $user->nomor_telepon,
                'foto_profil' => $user->foto_profil,
                'link_linkedin' => $user->link_linkedin,
                'Career_now' => $user->alumni?->Career_now ?: 'Belum tersedia',
                'alumni_id' => $user->alumni?->alumni_id,
            ]);

        // Get unique angkatan values for filter
        $angkatanList = User::where('role', 'alumni')
            ->whereNotNull('angkatan')
            ->distinct()
            ->orderBy('angkatan', 'desc')
            ->pluck('angkatan');

        return Inertia::render('Alumni/Index', [
            'alumni' => $alumni,
            'filters' => [
                'search' => $search,
                'angkatan' => $angkatan,
            ],
            'angkatanList' => $angkatanList,
        ]);
    }

    /**
     * Display alumni detail with career data.
     */
    public function show(Request $request, int $id): Response
    {
        $user = $request->user();
        $alumni = Alumni::with(['user', 'jobs', 'studies', 'trainings', 'internships'])
            ->findOrFail($id);

        // Alumni can only see their own detail
        if ($user->role === 'alumni') {
            $ownAlumni = Alumni::where('user_id', $user->user_id)->first();
            if (!$ownAlumni || $ownAlumni->alumni_id != $id) {
                abort(403, 'Akses tidak diizinkan');
            }
        }

        return Inertia::render('Alumni/Show', [
            'alumni' => [
                'user' => $alumni->user,
                'details' => [
                    'alumni_id' => $alumni->alumni_id,
                    'tahun_lulus' => $alumni->tahun_lulus,
                    'Career_now' => $alumni->Career_now,
                    'detail_career' => $alumni->detail_career,
                ],
                'careers' => [
                    'jobs' => $alumni->jobs,
                    'studies' => $alumni->studies,
                    'trainings' => $alumni->trainings,
                    'internships' => $alumni->internships,
                ],
            ],
        ]);
    }

    /**
     * Update alumni profile.
     */
    public function update(Request $request, int $id)
    {
        $user = $request->user();

        // Alumni can only update their own profile
        if ($user->role === 'alumni') {
            $ownAlumni = Alumni::where('user_id', $user->user_id)->first();
            if (!$ownAlumni || $ownAlumni->alumni_id != $id) {
                abort(403, 'Akses tidak diizinkan');
            }
        }

        $request->validate([
            'angkatan' => 'sometimes|integer',
            'nomor_telepon' => 'sometimes|string',
            'link_linkedin' => 'sometimes|string|nullable',
            'link_instagram' => 'sometimes|string|nullable',
            'Career_now' => 'sometimes|string|nullable',
            'detail_career' => 'sometimes|string|nullable',
            'tahun_lulus' => 'sometimes|integer|nullable',
        ]);

        DB::transaction(function () use ($request, $id) {
            $alumni = Alumni::findOrFail($id);
            $userModel = $alumni->user;

            // Update user fields
            $userModel->fill($request->only(['angkatan', 'nomor_telepon', 'link_linkedin', 'link_instagram']));
            $userModel->save();

            // Update alumni fields
            $alumni->fill($request->only(['tahun_lulus', 'Career_now', 'detail_career']));
            $alumni->save();
        });

        return back()->with('success', 'Data berhasil diperbarui');
    }
}
