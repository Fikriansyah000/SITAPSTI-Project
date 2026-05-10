<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Alumni;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create Admin
        User::create([
            'nama_lengkap' => 'Administrator SITAPSTI',
            'email' => 'admin@upi.edu',
            'password' => Hash::make('password123'),
            'nim_nip' => 123456789,
            'role' => 'admin',
        ]);

        // Create Dosen
        User::create([
            'nama_lengkap' => 'Dosen Pembimbing',
            'email' => 'dosen@upi.edu',
            'password' => Hash::make('password123'),
            'nim_nip' => 198001012005011001,
            'role' => 'dosen',
        ]);

        // Create Alumni
        $alumniUser = User::create([
            'nama_lengkap' => 'Alumni Contoh',
            'email' => 'alumni@upi.edu',
            'password' => Hash::make('password123'),
            'nim_nip' => 1900123,
            'angkatan' => 2019,
            'role' => 'alumni',
        ]);

        Alumni::create([
            'user_id' => $alumniUser->user_id,
            'tahun_lulus' => 2023,
            'Career_now' => 'Software Engineer',
        ]);

        // Create Mahasiswa
        User::create([
            'nama_lengkap' => 'Mahasiswa Aktif',
            'email' => 'mahasiswa@upi.edu',
            'password' => Hash::make('password123'),
            'nim_nip' => 2100456,
            'angkatan' => 2021,
            'role' => 'mahasiswa',
        ]);
    }
}
