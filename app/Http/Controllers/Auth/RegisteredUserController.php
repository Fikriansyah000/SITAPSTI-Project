<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Alumni;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'nama_lengkap' => 'required|string|max:255',
            'nim_nip' => 'required|integer',
            'email' => 'required|string|lowercase|email|max:255|unique:user,email',
            'nomor_telepon' => 'required|string|max:20',
            'role' => 'required|in:mahasiswa,alumni,dosen',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'angkatan' => 'required_if:role,alumni|nullable|integer|min:1900|max:' . date('Y'),
            'tahun_lulus' => 'required_if:role,alumni|nullable|integer|min:1900',
        ]);

        // Additional validation for alumni
        if ($request->role === 'alumni' && $request->tahun_lulus < $request->angkatan) {
            throw ValidationException::withMessages([
                'tahun_lulus' => 'Tahun lulus tidak boleh sebelum angkatan.',
            ]);
        }

        $user = DB::transaction(function () use ($request) {
            $user = User::create([
                'nama_lengkap' => $request->nama_lengkap,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'nim_nip' => $request->nim_nip,
                'angkatan' => $request->angkatan,
                'nomor_telepon' => $request->nomor_telepon,
                'foto_profil' => null,
                'role' => $request->role,
                'link_linkedin' => null,
                'link_instagram' => null,
                'status_aktif' => 1,
                'tanggal_daftar' => now(),
            ]);

            // Create alumni record if role is alumni
            if ($request->role === 'alumni') {
                Alumni::create([
                    'user_id' => $user->user_id,
                    'tahun_lulus' => $request->tahun_lulus,
                    'Career_now' => '-',
                ]);
            }

            return $user;
        });

        event(new Registered($user));
        Auth::login($user);

        return redirect(route('dashboard', absolute: false));
    }
}
