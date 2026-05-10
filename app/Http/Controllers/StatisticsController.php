<?php

namespace App\Http\Controllers;

use App\Models\Alumni;
use App\Models\CareerJob;
use App\Models\CareerStudy;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class StatisticsController extends Controller
{
    public function index(Request $request): Response
    {
        $totalAlumni = Alumni::count();

        // Career distribution
        $careerDistribution = Alumni::select('Career_now', DB::raw('COUNT(*) as count'))
            ->whereNotNull('Career_now')
            ->where('Career_now', '!=', '-')
            ->groupBy('Career_now')
            ->orderBy('count', 'desc')
            ->get();

        // Jobs by year
        $jobsByYear = CareerJob::select(
                DB::raw('tahun_rekrutmen as year'),
                DB::raw('COUNT(*) as count')
            )
            ->groupBy('tahun_rekrutmen')
            ->orderBy('tahun_rekrutmen', 'asc')
            ->get();

        // Studies by jenjang
        $studiesByJenjang = CareerStudy::select(
                'jenjang',
                DB::raw('COUNT(*) as count')
            )
            ->groupBy('jenjang')
            ->orderBy('count', 'desc')
            ->get();

        // Alumni by angkatan
        $alumniByAngkatan = DB::table('user')
            ->where('role', 'alumni')
            ->where('status_aktif', 1)
            ->whereNotNull('angkatan')
            ->select('angkatan', DB::raw('COUNT(*) as count'))
            ->groupBy('angkatan')
            ->orderBy('angkatan', 'asc')
            ->get();

        return Inertia::render('Statistics/Index', [
            'stats' => [
                'total_alumni' => $totalAlumni,
                'total_jobs' => CareerJob::count(),
                'total_studies' => CareerStudy::count(),
                'career_distribution' => $careerDistribution,
                'jobs_by_year' => $jobsByYear,
                'studies_by_jenjang' => $studiesByJenjang,
                'alumni_by_angkatan' => $alumniByAngkatan,
            ],
        ]);
    }
}
