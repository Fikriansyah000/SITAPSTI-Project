<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * Matches existing 'user' table (singular) in db_sitapsti.
     */
    public function up(): void
    {
        Schema::create('user', function (Blueprint $table) {
            $table->id('user_id');
            $table->string('nama_lengkap');
            $table->string('email')->unique();
            $table->string('password');
            $table->bigInteger('nim_nip')->nullable();
            $table->integer('angkatan')->nullable();
            $table->string('nomor_telepon')->nullable();
            $table->string('foto_profil')->nullable();
            $table->enum('role', ['mahasiswa', 'alumni', 'dosen', 'admin'])->default('mahasiswa');
            $table->string('link_linkedin')->nullable();
            $table->string('link_instagram')->nullable();
            $table->tinyInteger('status_aktif')->default(1);
            $table->timestamp('tanggal_daftar')->nullable();
            $table->timestamp('last_login')->nullable();
            $table->timestamp('email_verified_at')->nullable();
            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('alumni', function (Blueprint $table) {
            $table->id('alumni_id');
            $table->foreignId('user_id')->constrained('user', 'user_id')->onDelete('cascade');
            $table->integer('tahun_lulus')->nullable();
            $table->string('Career_now')->nullable();
            $table->text('detail_career')->nullable();
            $table->timestamps();
        });

        Schema::create('career_job', function (Blueprint $table) {
            $table->id('job_id');
            $table->foreignId('alumni_id')->constrained('alumni', 'alumni_id')->onDelete('cascade');
            $table->string('nama_perusahaan');
            $table->string('posisi');
            $table->integer('tahun_rekrutmen');
            $table->integer('tahun_keluar')->nullable();
            $table->text('deskripsi')->nullable();
            $table->string('link_path')->nullable();
            $table->timestamp('tanggal_submit')->useCurrent();
            $table->timestamps();
        });

        Schema::create('career_study', function (Blueprint $table) {
            $table->id('study_id');
            $table->foreignId('alumni_id')->constrained('alumni', 'alumni_id')->onDelete('cascade');
            $table->string('nama_institusi');
            $table->string('program_studi');
            $table->string('jenjang');
            $table->integer('tahun_masuk');
            $table->integer('tahun_keluar')->nullable();
            $table->text('deskripsi')->nullable();
            $table->string('link_detail')->nullable();
            $table->timestamp('tanggal_submit')->useCurrent();
            $table->timestamps();
        });

        Schema::create('career_training', function (Blueprint $table) {
            $table->id('training_id');
            $table->foreignId('alumni_id')->constrained('alumni', 'alumni_id')->onDelete('cascade');
            $table->string('nama_penyelenggara');
            $table->integer('tahun');
            $table->text('deskripsi')->nullable();
            $table->string('link_detail')->nullable();
            $table->timestamp('tanggal_submit')->useCurrent();
            $table->timestamps();
        });

        Schema::create('career_internship', function (Blueprint $table) {
            $table->id('internship_id');
            $table->foreignId('alumni_id')->constrained('alumni', 'alumni_id')->onDelete('cascade');
            $table->string('nama_kegiatan');
            $table->string('penyelenggara');
            $table->integer('tahun');
            $table->text('deskripsi')->nullable();
            $table->string('link_detail')->nullable();
            $table->timestamp('tanggal_submit')->useCurrent();
            $table->timestamps();
        });

        Schema::create('survey', function (Blueprint $table) {
            $table->id('survey_id');
            $table->string('judul');
            $table->text('deskripsi')->nullable();
            $table->string('file_path');
            $table->foreignId('dibuat_oleh')->constrained('user', 'user_id')->onDelete('cascade');
            $table->date('tanggal_mulai');
            $table->date('tanggal_berakhir');
            $table->timestamps();
        });

        Schema::create('upload_survey', function (Blueprint $table) {
            $table->id('upload_id');
            $table->foreignId('survey_id')->constrained('survey', 'survey_id')->onDelete('cascade');
            $table->foreignId('alumni_id')->constrained('alumni', 'alumni_id')->onDelete('cascade');
            $table->string('file_path')->nullable();
            $table->timestamp('tanggal_upload')->useCurrent();
            $table->timestamps();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('upload_survey');
        Schema::dropIfExists('survey');
        Schema::dropIfExists('career_internship');
        Schema::dropIfExists('career_training');
        Schema::dropIfExists('career_study');
        Schema::dropIfExists('career_job');
        Schema::dropIfExists('alumni');
        Schema::dropIfExists('sessions');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('user');
    }
};
