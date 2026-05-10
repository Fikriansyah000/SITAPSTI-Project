<?php

namespace App\Http\Controllers;

use App\Models\Survey;
use App\Models\UploadSurvey;
use App\Models\Alumni;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SurveyController extends Controller
{
    /**
     * Display surveys — different view per role.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();

        if ($user->role === 'dosen') {
            // Dosen sees their own surveys
            $surveys = Survey::where('dibuat_oleh', $user->user_id)
                ->withCount('uploads')
                ->orderBy('created_at', 'desc')
                ->get();

            return Inertia::render('Surveys/Index', [
                'surveys' => $surveys,
                'viewMode' => 'dosen',
            ]);
        }

        // Alumni/mahasiswa see active surveys
        $currentDate = now()->format('Y-m-d');
        $surveys = Survey::where('tanggal_mulai', '<=', $currentDate)
            ->where('tanggal_berakhir', '>=', $currentDate)
            ->orderBy('tanggal_berakhir', 'asc')
            ->get();

        // Check if alumni already submitted
        $submittedSurveyIds = [];
        if ($user->role === 'alumni') {
            $alumni = Alumni::where('user_id', $user->user_id)->first();
            if ($alumni) {
                $submittedSurveyIds = UploadSurvey::where('alumni_id', $alumni->alumni_id)
                    ->pluck('survey_id')
                    ->toArray();
            }
        }

        return Inertia::render('Surveys/Index', [
            'surveys' => $surveys,
            'viewMode' => $user->role,
            'submittedSurveyIds' => $submittedSurveyIds,
        ]);
    }

    /**
     * Store a new survey (dosen only).
     */
    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'file' => 'required|file|mimes:pdf|max:10240',
            'tanggal_mulai' => 'required|date',
            'tanggal_berakhir' => 'required|date|after:tanggal_mulai',
        ]);

        $filePath = $request->file('file')->store('surveys', 'public');

        Survey::create([
            'judul' => $request->judul,
            'deskripsi' => $request->deskripsi,
            'file_path' => $filePath,
            'dibuat_oleh' => $request->user()->user_id,
            'tanggal_mulai' => $request->tanggal_mulai,
            'tanggal_berakhir' => $request->tanggal_berakhir,
        ]);

        return back()->with('success', 'Survey berhasil dibuat');
    }

    /**
     * Submit survey response (alumni only).
     */
    public function submit(Request $request, int $id)
    {
        $user = $request->user();
        $survey = Survey::findOrFail($id);
        $alumni = Alumni::where('user_id', $user->user_id)->firstOrFail();

        $request->validate([
            'file' => 'required|file|mimes:pdf|max:10240',
        ]);

        $filePath = $request->file('file')->store('survey_responses', 'public');

        UploadSurvey::create([
            'survey_id' => $survey->survey_id,
            'alumni_id' => $alumni->alumni_id,
            'file_path' => $filePath,
        ]);

        return back()->with('success', 'Survey berhasil disubmit');
    }

    /**
     * Get survey responses (dosen only).
     */
    public function responses(Request $request, int $id): Response
    {
        $user = $request->user();
        $survey = Survey::where('dibuat_oleh', $user->user_id)->findOrFail($id);

        $responses = UploadSurvey::with(['alumni.user'])
            ->where('survey_id', $survey->survey_id)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn ($upload) => [
                'upload_id' => $upload->upload_id,
                'alumni_name' => $upload->alumni?->user?->nama_lengkap ?? 'Unknown',
                'alumni_angkatan' => $upload->alumni?->user?->angkatan,
                'file_path' => $upload->file_path,
                'tanggal_upload' => $upload->tanggal_upload,
            ]);

        return Inertia::render('Surveys/Responses', [
            'survey' => $survey,
            'responses' => $responses,
        ]);
    }
}
