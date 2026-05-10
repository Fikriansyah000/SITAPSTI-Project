<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CareerJob extends Model
{
    protected $table = 'career_job';
    protected $primaryKey = 'job_id';

    protected $fillable = [
        'alumni_id',
        'nama_perusahaan',
        'posisi',
        'tahun_rekrutmen',
        'tahun_keluar',
        'deskripsi',
        'link_path',
    ];

    public function alumni(): BelongsTo
    {
        return $this->belongsTo(Alumni::class, 'alumni_id', 'alumni_id');
    }
}
