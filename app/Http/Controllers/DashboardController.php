<?php

namespace App\Http\Controllers;

use App\Models\Alumni;
use App\Models\CareerJob;
use App\Models\Survey;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        // Aggregate statistics
        $totalAlumni = Alumni::count();
        $totalUsers = User::where('status_aktif', 1)->count();

        $careerStats = Alumni::select('Career_now', DB::raw('COUNT(*) as count'))
            ->whereNotNull('Career_now')
            ->where('Career_now', '!=', '-')
            ->groupBy('Career_now')
            ->get()
            ->pluck('count', 'Career_now');

        $totalCareer = $careerStats->sum();
        $percentWorking = $totalCareer > 0 ? round(($careerStats['Bekerja'] ?? 0) / $totalCareer * 100) : 0;
        $percentStudying = $totalCareer > 0 ? round(($careerStats['Studi Lanjut'] ?? 0) / $totalCareer * 100) : 0;
        $percentEntrepreneur = $totalCareer > 0 ? round(($careerStats['Wirausaha/Bisnis'] ?? 0) / $totalCareer * 100) : 0;

        // Active surveys count
        $activeSurveys = Survey::where('tanggal_mulai', '<=', now())
            ->where('tanggal_berakhir', '>=', now())
            ->count();

        // Total jobs recorded
        $totalJobs = CareerJob::count();

        // Alumni-specific data
        $alumniData = null;
        if ($user->role === 'alumni' && $user->alumni) {
            $alumni = $user->alumni;
            $alumniData = [
                'alumni_id' => $alumni->alumni_id,
                'Career_now' => $alumni->Career_now,
                'tahun_lulus' => $alumni->tahun_lulus,
                'total_jobs' => $alumni->jobs()->count(),
                'total_studies' => $alumni->studies()->count(),
                'total_trainings' => $alumni->trainings()->count(),
                'total_internships' => $alumni->internships()->count(),
            ];
        }

        return Inertia::render('Dashboard', [
            'stats' => [
                'total_alumni' => $totalAlumni,
                'total_users' => $totalUsers,
                'percent_working' => $percentWorking,
                'percent_studying' => $percentStudying,
                'percent_entrepreneur' => $percentEntrepreneur,
                'active_surveys' => $activeSurveys,
                'total_jobs' => $totalJobs,
            ],
            'alumniData' => $alumniData,
        ]);
    }
}
