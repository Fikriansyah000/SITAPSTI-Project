<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CareerStudy extends Model
{
    protected $table = 'career_study';
    protected $primaryKey = 'study_id';

    protected $fillable = [
        'alumni_id',
        'nama_institusi',
        'program_studi',
        'jenjang',
        'tahun_masuk',
        'tahun_keluar',
        'deskripsi',
        'link_detail',
    ];

    public function alumni(): BelongsTo
    {
        return $this->belongsTo(Alumni::class, 'alumni_id', 'alumni_id');
    }
}
