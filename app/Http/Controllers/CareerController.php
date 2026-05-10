<?php

namespace App\Http\Controllers;

use App\Models\Alumni;
use App\Models\CareerJob;
use App\Models\CareerStudy;
use App\Models\CareerTraining;
use App\Models\CareerInternship;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CareerController extends Controller
{
    /**
     * Display all career data for authenticated alumni.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();

        return Inertia::render('Careers/Index', [
            'careers' => [
                'jobs' => $alumni->jobs()->orderBy('tahun_rekrutmen', 'desc')->get(),
                'studies' => $alumni->studies()->orderBy('tahun_masuk', 'desc')->get(),
                'trainings' => $alumni->trainings()->orderBy('tahun', 'desc')->get(),
                'internships' => $alumni->internships()->orderBy('tahun', 'desc')->get(),
            ],
            'alumni_id' => $alumni->alumni_id,
        ]);
    }

    // ========== JOBS ==========

    public function storeJob(Request $request)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();

        $validated = $request->validate([
            'nama_perusahaan' => 'required|string|max:255',
            'posisi' => 'required|string|max:255',
            'tahun_rekrutmen' => 'required|integer',
            'tahun_keluar' => 'nullable|integer',
            'deskripsi' => 'nullable|string',
            'link_path' => 'nullable|string|max:500',
        ]);

        $validated['alumni_id'] = $alumni->alumni_id;
        CareerJob::create($validated);

        return back()->with('success', 'Data pekerjaan berhasil disimpan');
    }

    public function updateJob(Request $request, int $id)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();
        $job = CareerJob::where('alumni_id', $alumni->alumni_id)->findOrFail($id);

        $validated = $request->validate([
            'nama_perusahaan' => 'sometimes|string|max:255',
            'posisi' => 'sometimes|string|max:255',
            'tahun_rekrutmen' => 'sometimes|integer',
            'tahun_keluar' => 'nullable|integer',
            'deskripsi' => 'nullable|string',
            'link_path' => 'nullable|string|max:500',
        ]);

        $job->update($validated);

        return back()->with('success', 'Data pekerjaan berhasil diperbarui');
    }

    public function destroyJob(Request $request, int $id)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();
        $job = CareerJob::where('alumni_id', $alumni->alumni_id)->findOrFail($id);

        $job->delete();

        return back()->with('success', 'Data pekerjaan berhasil dihapus');
    }

    // ========== STUDIES ==========

    public function storeStudy(Request $request)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();

        $validated = $request->validate([
            'nama_institusi' => 'required|string|max:255',
            'program_studi' => 'required|string|max:255',
            'jenjang' => 'required|string|max:100',
            'tahun_masuk' => 'required|integer',
            'tahun_keluar' => 'nullable|integer',
            'deskripsi' => 'nullable|string',
            'link_detail' => 'nullable|string|max:500',
        ]);

        $validated['alumni_id'] = $alumni->alumni_id;
        CareerStudy::create($validated);

        return back()->with('success', 'Data studi lanjut berhasil disimpan');
    }

    public function updateStudy(Request $request, int $id)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();
        $study = CareerStudy::where('alumni_id', $alumni->alumni_id)->findOrFail($id);

        $validated = $request->validate([
            'nama_institusi' => 'sometimes|string|max:255',
            'program_studi' => 'sometimes|string|max:255',
            'jenjang' => 'sometimes|string|max:100',
            'tahun_masuk' => 'sometimes|integer',
            'tahun_keluar' => 'nullable|integer',
            'deskripsi' => 'nullable|string',
            'link_detail' => 'nullable|string|max:500',
        ]);

        $study->update($validated);

        return back()->with('success', 'Data studi lanjut berhasil diperbarui');
    }

    public function destroyStudy(Request $request, int $id)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();
        $study = CareerStudy::where('alumni_id', $alumni->alumni_id)->findOrFail($id);

        $study->delete();

        return back()->with('success', 'Data studi lanjut berhasil dihapus');
    }

    // ========== TRAININGS ==========

    public function storeTraining(Request $request)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();

        $validated = $request->validate([
            'nama_penyelenggara' => 'required|string|max:255',
            'tahun' => 'required|integer',
            'deskripsi' => 'nullable|string',
            'link_detail' => 'nullable|string|max:500',
        ]);

        $validated['alumni_id'] = $alumni->alumni_id;
        CareerTraining::create($validated);

        return back()->with('success', 'Data pelatihan berhasil disimpan');
    }

    public function updateTraining(Request $request, int $id)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();
        $training = CareerTraining::where('alumni_id', $alumni->alumni_id)->findOrFail($id);

        $validated = $request->validate([
            'nama_penyelenggara' => 'sometimes|string|max:255',
            'tahun' => 'sometimes|integer',
            'deskripsi' => 'nullable|string',
            'link_detail' => 'nullable|string|max:500',
        ]);

        $training->update($validated);

        return back()->with('success', 'Data pelatihan berhasil diperbarui');
    }

    public function destroyTraining(Request $request, int $id)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();
        $training = CareerTraining::where('alumni_id', $alumni->alumni_id)->findOrFail($id);

        $training->delete();

        return back()->with('success', 'Data pelatihan berhasil dihapus');
    }

    // ========== INTERNSHIPS ==========

    public function storeInternship(Request $request)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();

        $validated = $request->validate([
            'nama_kegiatan' => 'required|string|max:255',
            'penyelenggara' => 'required|string|max:255',
            'tahun' => 'required|integer',
            'deskripsi' => 'nullable|string',
            'link_detail' => 'nullable|string|max:500',
        ]);

        $validated['alumni_id'] = $alumni->alumni_id;
        CareerInternship::create($validated);

        return back()->with('success', 'Data magang berhasil disimpan');
    }

    public function updateInternship(Request $request, int $id)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();
        $internship = CareerInternship::where('alumni_id', $alumni->alumni_id)->findOrFail($id);

        $validated = $request->validate([
            'nama_kegiatan' => 'sometimes|string|max:255',
            'penyelenggara' => 'sometimes|string|max:255',
            'tahun' => 'sometimes|integer',
            'deskripsi' => 'nullable|string',
            'link_detail' => 'nullable|string|max:500',
        ]);

        $internship->update($validated);

        return back()->with('success', 'Data magang berhasil diperbarui');
    }

    public function destroyInternship(Request $request, int $id)
    {
        $user = $request->user();
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();
        $internship = CareerInternship::where('alumni_id', $alumni->alumni_id)->findOrFail($id);

        $internship->delete();

        return back()->with('success', 'Data magang berhasil dihapus');
    }
}
