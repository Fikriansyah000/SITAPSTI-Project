<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CareerInternship extends Model
{
    protected $table = 'career_internship';
    protected $primaryKey = 'internship_id';

    protected $fillable = [
        'alumni_id',
        'nama_kegiatan',
        'penyelenggara',
        'tahun',
        'deskripsi',
        'link_detail',
    ];

    public function alumni(): BelongsTo
    {
        return $this->belongsTo(Alumni::class, 'alumni_id', 'alumni_id');
    }
}
