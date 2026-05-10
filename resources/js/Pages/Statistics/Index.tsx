import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { StatisticsData, PageProps } from '@/types';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

interface StatsProps extends PageProps {
    stats: StatisticsData;
}

export default function StatisticsIndex({ stats }: StatsProps) {
    const chartColors = [
        "#4e73df", "#1cc88a", "#f6c23e", "#36b9cc", "#e74a3b", "#858796", "#fd7e14",
        "#6f42c1", "#e83e8c", "#20c997", "#0dcaf0"
    ];

    // Data for Angkatan
    const totalAngkatan = stats.alumni_by_angkatan.reduce((sum, item) => sum + item.count, 0);
    const angkatanChartData = {
        labels: stats.alumni_by_angkatan.map(item => item.angkatan.toString()),
        datasets: [
            {
                data: stats.alumni_by_angkatan.map(item => item.count),
                backgroundColor: chartColors,
                borderWidth: 1,
            },
        ],
    };

    // Data for Karier
    const totalKarier = stats.career_distribution.reduce((sum, item) => sum + item.count, 0);
    const karierChartData = {
        labels: stats.career_distribution.map(item => item.Career_now),
        datasets: [
            {
                data: stats.career_distribution.map(item => item.count),
                backgroundColor: chartColors,
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top' as const,
                labels: { font: { family: "'Poppins', sans-serif" } }
            },
            tooltip: {
                callbacks: {
                    label: function (context: any) {
                        const label = context.label || "";
                        const value = context.formattedValue || "";
                        const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
                        const percentage = total > 0 ? Math.round((context.raw / total) * 100) : 0;
                        return `${label}: ${value} (${percentage}%)`;
                    },
                },
            },
        },
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-navy">Informasi Data Alumni</h2>}>
            <Head title="Statistik" />
            
            <div className="py-8 font-sans">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Section 1: Jumlah Angkatan */}
                    <div className="bg-gradient-to-br from-[#dce6f5] to-[#f0f5fc] rounded-2xl p-8 shadow-sm border border-[#cfd8e3]">
                        <h2 className="text-2xl font-bold text-navy mb-6">Jumlah Angkatan (2018–2024)</h2>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gradient-to-r from-[#cfd8e3] to-[#e2e8f0] text-navy">
                                            <th className="py-4 px-6 font-semibold border-b border-gray-200">Angkatan</th>
                                            <th className="py-4 px-6 font-semibold border-b border-gray-200 text-center">Jumlah</th>
                                            <th className="py-4 px-6 font-semibold border-b border-gray-200 text-center">Persentase</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.alumni_by_angkatan.map((item, idx) => {
                                            const persen = totalAngkatan > 0 ? ((item.count / totalAngkatan) * 100).toFixed(1) : "0";
                                            return (
                                                <tr key={idx} className="hover:bg-gray-50 transition-colors border-b border-gray-100">
                                                    <td className="py-3 px-6 text-gray-700">{item.angkatan}</td>
                                                    <td className="py-3 px-6 text-center font-medium text-gray-800">{item.count}</td>
                                                    <td className="py-3 px-6 text-center text-gray-600">{persen}%</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                    <tfoot>
                                        <tr className="bg-gray-50 font-bold text-navy">
                                            <td className="py-4 px-6">Total</td>
                                            <td className="py-4 px-6 text-center text-blue-600">{totalAngkatan}</td>
                                            <td className="py-4 px-6 text-center text-blue-600">100%</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                            
                            <div className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-center border border-gray-100 h-full min-h-[350px]">
                                {stats.alumni_by_angkatan.length > 0 ? (
                                    <div className="w-full h-64 relative">
                                        <Doughnut data={angkatanChartData} options={chartOptions} />
                                    </div>
                                ) : (
                                    <p className="text-gray-400">Belum ada data angkatan</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Karier Setelah Lulus */}
                    <div className="bg-gradient-to-br from-[#d1d9e6] to-[#eaf0f7] rounded-2xl p-8 shadow-sm border border-[#c4cedd]">
                        <h2 className="text-2xl font-bold text-navy mb-6">Karier Setelah Lulus</h2>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gradient-to-r from-[#cfd8e3] to-[#e2e8f0] text-navy">
                                            <th className="py-4 px-6 font-semibold border-b border-gray-200">Kategori</th>
                                            <th className="py-4 px-6 font-semibold border-b border-gray-200 text-center">Jumlah</th>
                                            <th className="py-4 px-6 font-semibold border-b border-gray-200 text-center">Persentase</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.career_distribution.map((item, idx) => {
                                            const persen = totalKarier > 0 ? ((item.count / totalKarier) * 100).toFixed(1) : "0";
                                            return (
                                                <tr key={idx} className="hover:bg-gray-50 transition-colors border-b border-gray-100">
                                                    <td className="py-3 px-6 text-gray-700">{item.Career_now}</td>
                                                    <td className="py-3 px-6 text-center font-medium text-gray-800">{item.count}</td>
                                                    <td className="py-3 px-6 text-center text-gray-600">{persen}%</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                    <tfoot>
                                        <tr className="bg-gray-50 font-bold text-navy">
                                            <td className="py-4 px-6">Total</td>
                                            <td className="py-4 px-6 text-center text-blue-600">{totalKarier}</td>
                                            <td className="py-4 px-6 text-center text-blue-600">100%</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                            
                            <div className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-center border border-gray-100 h-full min-h-[350px]">
                                {stats.career_distribution.length > 0 ? (
                                    <div className="w-full h-64 relative">
                                        <Doughnut data={karierChartData} options={chartOptions} />
                                    </div>
                                ) : (
                                    <p className="text-gray-400">Belum ada data karier</p>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
