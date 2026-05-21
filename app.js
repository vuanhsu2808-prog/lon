/**
 * FitTrack App - Premium Fitness Dashboard
 * Built with HTML, CSS, Vanilla JS, jQuery, Bootstrap 5 & Chart.js
 */

$(document).ready(function() {
    // --- APP STATE ---
    let workouts = [];
    const STORAGE_KEY = 'fittrack_workouts_v1';
    let caloriesChart = null;

    // --- INITIAL DATA (15 Bài tập) ---
    const MOCK_DATA = [
        { id: '1', TenBaiTap: 'Hít đất (Push-ups)', LoaiBaiTap: 'Sức mạnh', NhomCo: 'Ngực', ThoiGian: 20, TongCalo: 150, HinhAnh: 'https://images.unsplash.com/photo-1598971639058-aba3cba21cab?q=80&w=800', GhiChu: 'Tập trung vào form chuẩn.', CanNangHienTai: 75, MucTieuCanNang: 70, LoTrinhTapLuyen: '3 hiệp x 15 lần' },
        { id: '2', TenBaiTap: 'Kéo xà (Pull-ups)', LoaiBaiTap: 'Sức mạnh', NhomCo: 'Lưng', ThoiGian: 25, TongCalo: 180, HinhAnh: 'https://images.unsplash.com/photo-1594737625785-a6bad8bff9c8?q=80&w=800', GhiChu: 'Cằm vượt xà.', CanNangHienTai: 75, MucTieuCanNang: 70, LoTrinhTapLuyen: '4 hiệp x 8 lần' },
        { id: '3', TenBaiTap: 'Deadlift', LoaiBaiTap: 'Sức mạnh', NhomCo: 'Toàn thân', ThoiGian: 45, TongCalo: 400, HinhAnh: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800', GhiChu: 'Giữ lưng thẳng.', CanNangHienTai: 74.8, MucTieuCanNang: 70, LoTrinhTapLuyen: '5 hiệp x 5 lần' },
        { id: '4', TenBaiTap: 'Squat (Gánh tạ)', LoaiBaiTap: 'Sức mạnh', NhomCo: 'Chân', ThoiGian: 40, TongCalo: 350, HinhAnh: 'https://images.unsplash.com/photo-1574673139641-87b189274332?q=80&w=800', GhiChu: 'Xuống sâu.', CanNangHienTai: 74.5, MucTieuCanNang: 70, LoTrinhTapLuyen: '4 hiệp x 12 lần' },
        { id: '5', TenBaiTap: 'Bench Press', LoaiBaiTap: 'Sức mạnh', NhomCo: 'Ngực', ThoiGian: 45, TongCalo: 300, HinhAnh: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800', GhiChu: 'Ổn định bả vai.', CanNangHienTai: 74.2, MucTieuCanNang: 70, LoTrinhTapLuyen: '4 hiệp x 10 lần' },
        { id: '6', TenBaiTap: 'Shoulder Press', LoaiBaiTap: 'Sức mạnh', NhomCo: 'Vai', ThoiGian: 35, TongCalo: 220, HinhAnh: 'https://images.unsplash.com/photo-1541534741688-6078c64b5ea5?q=80&w=800', GhiChu: 'Đẩy thẳng tay.', CanNangHienTai: 74, MucTieuCanNang: 70, LoTrinhTapLuyen: '3 hiệp x 12 lần' },
        { id: '7', TenBaiTap: 'Chạy bộ (Running)', LoaiBaiTap: 'Cardio', NhomCo: 'Tim mạch', ThoiGian: 30, TongCalo: 350, HinhAnh: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800', GhiChu: 'Nhịp thở đều.', CanNangHienTai: 73.8, MucTieuCanNang: 70, LoTrinhTapLuyen: '5km tốc độ 10' },
        { id: '8', TenBaiTap: 'Đạp xe (Cycling)', LoaiBaiTap: 'Cardio', NhomCo: 'Tim mạch', ThoiGian: 40, TongCalo: 400, HinhAnh: 'https://images.unsplash.com/photo-1484156811203-aa996020524b?q=80&w=800', GhiChu: 'Kháng lực mức 5.', CanNangHienTai: 73.5, MucTieuCanNang: 70, LoTrinhTapLuyen: '10km' },
        { id: '9', TenBaiTap: 'Plank', LoaiBaiTap: 'Core', NhomCo: 'Bụng', ThoiGian: 10, TongCalo: 80, HinhAnh: 'https://images.unsplash.com/photo-1548690312-e3b507d17a4d?q=80&w=800', GhiChu: 'Không võng lưng.', CanNangHienTai: 73.2, MucTieuCanNang: 70, LoTrinhTapLuyen: '3 lần x 60s' },
        { id: '10', TenBaiTap: 'Gập bụng (Crunches)', LoaiBaiTap: 'Core', NhomCo: 'Bụng', ThoiGian: 15, TongCalo: 120, HinhAnh: 'https://images.unsplash.com/photo-1517838276535-24929314596b?q=80&w=800', GhiChu: 'Gồng bụng.', CanNangHienTai: 73, MucTieuCanNang: 70, LoTrinhTapLuyen: '4 hiệp x 20 lần' },
        { id: '11', TenBaiTap: 'Leg Press', LoaiBaiTap: 'Sức mạnh', NhomCo: 'Chân', ThoiGian: 30, TongCalo: 250, HinhAnh: 'https://plus.unsplash.com/premium_photo-1664109999537-088e7d964cb5?q=80&w=800', GhiChu: 'Không khóa gối.', CanNangHienTai: 72.8, MucTieuCanNang: 70, LoTrinhTapLuyen: '4 hiệp x 15 lần' },
        { id: '12', TenBaiTap: 'Burpees', LoaiBaiTap: 'HIIT', NhomCo: 'Toàn thân', ThoiGian: 20, TongCalo: 280, HinhAnh: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800', GhiChu: 'Bật nhảy cao.', CanNangHienTai: 72.5, MucTieuCanNang: 70, LoTrinhTapLuyen: '5 vòng x 10' },
        { id: '13', TenBaiTap: 'Nhảy dây', LoaiBaiTap: 'Cardio', NhomCo: 'Tim mạch', ThoiGian: 15, TongCalo: 200, HinhAnh: 'https://images.unsplash.com/photo-1544033527-b192daee1f5b?q=80&w=800', GhiChu: 'Mũi chân tiếp đất.', CanNangHienTai: 72.2, MucTieuCanNang: 70, LoTrinhTapLuyen: '15 phút liên tục' },
        { id: '14', TenBaiTap: 'HIIT Cardio', LoaiBaiTap: 'HIIT', NhomCo: 'Toàn thân', ThoiGian: 25, TongCalo: 320, HinhAnh: 'https://images.unsplash.com/photo-1517838276535-24929314596b?q=80&w=800', GhiChu: 'Cường độ tối đa.', CanNangHienTai: 72, MucTieuCanNang: 70, LoTrinhTapLuyen: '10 vòng x 45s' },
        { id: '15', TenBaiTap: 'Cardio Box', LoaiBaiTap: 'Cardio', NhomCo: 'Toàn thân', ThoiGian: 30, TongCalo: 300, HinhAnh: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800', GhiChu: 'Ra đòn mạnh.', CanNangHienTai: 71.8, MucTieuCanNang: 70, LoTrinhTapLuyen: '12 hiệp' }
    ];

    // --- CORE FUNCTIONS (CRUD) ---
    
    // FETCH (GET All)
    function fetchWorkouts() {
        // Giả lập Fetch API/AJAX từ MockAPI
        return new Promise((resolve) => {
            const data = localStorage.getItem(STORAGE_KEY);
            if (data) {
                workouts = JSON.parse(data);
            } else {
                workouts = [...MOCK_DATA];
                localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
            }
            setTimeout(() => {
                resolve(workouts);
                renderApp();
                $('#loader').fadeOut();
            }, 800);
        });
    }

    // SAVE (POST/PUT)
    function saveWorkout(data) {
        if (data.id) {
            // Update (PUT)
            workouts = workouts.map(w => w.id === data.id ? data : w);
            showToast('Cập nhật bài tập thành công!', 'success');
        } else {
            // Create (POST)
            data.id = Date.now().toString();
            workouts.unshift(data);
            showToast('Đã thêm bài tập mới!', 'success');
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
        renderApp();
        bootstrap.Modal.getInstance($('#workoutModal')[0]).hide();
    }

    // DELETE
    function deleteWorkout(id) {
        if (confirm('Bạn có chắc muốn xóa bài tập này không?')) {
            workouts = workouts.filter(w => String(w.id) !== String(id));
            localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
            renderApp();
            showToast('Đã xóa bài tập!', 'danger');
        }
    }

    // --- UI RENDERING ---

    function renderApp() {
        renderDashboard();
        renderWorkoutGrid();
        renderProgress();
        renderSchedule();
        updateCharts();
        renderCompanions();
        updateProfileUI(); // Keep profile values and general BMI in sync
    }

    // --- PROGRESS TAB ---
    let muscleChart = null;
    let weightChart = null;

    function renderProgress() {
        const groups = {};
        workouts.forEach(w => {
            groups[w.NhomCo] = (groups[w.NhomCo] || 0) + 1;
        });

        const ctxMuscle = document.getElementById('muscleDistributionChart')?.getContext('2d');
        if (ctxMuscle) {
            if (muscleChart) muscleChart.destroy();
            muscleChart = new Chart(ctxMuscle, {
                type: 'doughnut',
                data: {
                    labels: Object.keys(groups),
                    datasets: [{
                        data: Object.values(groups),
                        backgroundColor: ['#00f2ff', '#9d00ff', '#ff8c00', '#10b981', '#ef4444', '#3b82f6', '#f59e0b'],
                        borderWidth: 0
                    }]
                },
                options: { 
                    responsive: true, 
                    maintainAspectRatio: false, 
                    onClick: (e, elements) => {
                        if (elements.length > 0) {
                            const index = elements[0].index;
                            const muscleGroup = Object.keys(groups)[index];
                            const count = Object.values(groups)[index];
                            
                            const action = confirm(`Nhóm cơ: ${muscleGroup} (${count} bài tập)\n\nNhấn OK để Lọc danh sách bài tập của nhóm cơ này.\nNhấn Cancel để Thêm bài tập mới cho nhóm cơ này.`);
                            if (action) {
                                $(`.nav-link[data-tab="workouts"]`).click();
                                const optionToSelect = Array.from(document.querySelectorAll('#filterType option')).find(opt => opt.value.toLowerCase() === muscleGroup.toLowerCase() || muscleGroup.toLowerCase().includes(opt.value.toLowerCase()));
                                if (optionToSelect) {
                                    $('#filterType').val(optionToSelect.value).change();
                                } else {
                                    $('#filterType').val('Tất cả').change();
                                    $('#globalSearch').val(muscleGroup).trigger('input');
                                }
                                showToast(`Đang hiển thị danh sách bài tập nhóm cơ: ${muscleGroup}`);
                            } else {
                                $(`.nav-link[data-tab="workouts"]`).click();
                                $('#btnAddWorkout').click();
                                setTimeout(() => {
                                    $('#muscle').val(muscleGroup);
                                }, 100);
                            }
                        }
                    },
                    plugins: { 
                        legend: { 
                            position: 'right', 
                            labels: { 
                                color: document.body.classList.contains('light-mode') ? '#0f172a' : '#fff' 
                            } 
                        } 
                    } 
                }
            });
        }

        const ctxWeight = document.getElementById('weightHistoryChart')?.getContext('2d');
        if (ctxWeight) {
            const lastData = [...workouts].reverse().slice(-10);
            if (weightChart) weightChart.destroy();
            weightChart = new Chart(ctxWeight, {
                type: 'line',
                data: {
                    labels: lastData.map((_, i) => `B${i+1}`),
                    datasets: [{
                        label: 'Cân nặng (kg)',
                        data: lastData.map(w => w.CanNangHienTai),
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointRadius: 6,
                        pointHoverRadius: 10
                    }]
                },
                options: { 
                    responsive: true, 
                    maintainAspectRatio: false, 
                    onClick: (e, elements) => {
                        if (elements.length > 0) {
                            const index = elements[0].index;
                            const currentVal = lastData[index].CanNangHienTai;
                            const newVal = prompt(`Nhập cân nặng mới cho thực hiện thứ ${index + 1}:`, currentVal);
                            if (newVal !== null && !isNaN(newVal)) {
                                lastData[index].CanNangHienTai = Number(newVal);
                                // Also update profile weight if this is the most recent (last in reverse list = first in chronological)
                                if (index === lastData.length - 1) {
                                    userProfile.weight = Number(newVal);
                                    localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
                                }
                                localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
                                setTimeout(() => {
                                    renderApp();
                                    showToast('Đã cập nhật cân nặng từ biểu đồ!');
                                }, 10);
                            }
                        }
                    },
                    scales: { y: { ticks: { color: '#fff' } }, x: { ticks: { color: '#fff' } } },
                    plugins: { legend: { labels: { color: '#fff' } } }
                }
            });
        }
    }

    // --- SCHEDULE TAB ---
    const SCHEDULE_KEY = 'fittrack_schedule_v1';
    let userSchedule = [true, false, true, false, true, true, false]; // Default: Mon, Wed, Fri, Sat

    function loadSchedule() {
        const data = localStorage.getItem(SCHEDULE_KEY);
        if (data) {
            userSchedule = JSON.parse(data);
        }
    }

    function toggleSchedule(index) {
        userSchedule[index] = !userSchedule[index];
        localStorage.setItem(SCHEDULE_KEY, JSON.stringify(userSchedule));
        renderSchedule();
        showToast('Đã cập nhật lịch trình!');
    }

    function renderSchedule() {
        const grid = $('#calendarGrid');
        grid.empty();
        const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ Nhật'];
        
        days.forEach((day, i) => {
            const hasWorkout = userSchedule[i];
            const dayHtml = `
                <div class="col">
                    <div class="glass p-3 rounded-4 text-center cursor-pointer schedule-day ${hasWorkout ? 'border-neon active-schedule' : 'opacity-50'}" data-index="${i}">
                        <p class="small fw-bold mb-2">${day}</p>
                        <div class="icon-circle mx-auto mb-2 ${hasWorkout ? 'bg-neon-blue' : 'bg-secondary'}">
                            <i class="fas ${hasWorkout ? 'fa-check text-dark' : 'fa-minus'}"></i>
                        </div>
                        <p class="x-small mb-0">${hasWorkout ? 'Tập luyện' : 'Nghỉ ngơi'}</p>
                    </div>
                </div>
            `;
            grid.append(dayHtml);
        });
    }

    $(document).on('click', '.schedule-day', function() {
        const index = $(this).data('index');
        toggleSchedule(index);
    });

    // --- PROGRESS BAR INTERACTION ---
    $(document).on('click', '#progressContainer', function(e) {
        const offset = $(this).offset();
        const width = $(this).width();
        const x = e.pageX - offset.left;
        const percentage = Math.round((x / width) * 100);
        
        userGoals.manualProgress = percentage;
        localStorage.setItem(GOALS_KEY, JSON.stringify(userGoals));
        
        $('#progressBar').css('width', `${percentage}%`);
        $('#progressText, #statProgress').text(`${percentage}%`);
        showToast(`Đã lưu tiến độ: ${percentage}%`);
    });

    $(document).on('click', '.bmi-interactive, .interactive-bmi', function(e) {
        e.stopPropagation();
        $(`.nav-link[data-tab="dashboard"]`).click();
        $('#btnBmiTabSaved').click(); // Switch to saved editor inside the BMI tab
        const target = $('#bmiCalcHeightSlider');
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 150
            }, 600);
            target.focus();
            showToast("Đã mở bộ tinh chỉnh chỉ số BMI cá nhân!");
        }
    });

    // --- INTERACTIVE BMI CALCULATOR ---
    
    // Switch between calculator tool and personal BMI editor
    $(document).on('click', '.btn-bmi-tab', function() {
        $('.btn-bmi-tab').removeClass('active text-white').addClass('text-white-50');
        $(this).addClass('active text-white').removeClass('text-white-50');
        
        const isTool = $(this).attr('id') === 'btnBmiTabTool';
        if (isTool) {
            $('#bmiGroupTool').removeClass('d-none');
            $('#bmiGroupSaved').addClass('d-none');
        } else {
            $('#bmiGroupTool').addClass('d-none');
            $('#bmiGroupSaved').removeClass('d-none');
            // Sync saved sliders to match model
            $('#bmiCalcHeightSlider').val(userProfile.height);
            $('#bmiCalcWeightSlider').val(userProfile.weight);
            updateBmiCalcUI();
        }
    });

    // --- 1. QUICK CALCULATOR TOOL ---
    function updateBmiToolUI() {
        const height = Number($('#bmiToolHeightSlider').val()) || 175;
        const weight = Number($('#bmiToolWeightSlider').val()) || 70;
        
        $('#bmiToolHeightVal').text(`${height} cm`);
        $('#bmiToolWeightVal').text(`${weight.toFixed(1)} kg`);
        
        const heightM = height / 100;
        const bmi = (weight / (heightM * heightM)).toFixed(1);
        const bmiNum = Number(bmi);
        
        $('#bmiToolValue').text(bmi);
        
        let status = 'Đạt chuẩn (Bình thường)';
        let statusClass = 'text-success';
        let advice = 'Chỉ số lý tưởng cho thử nghiệm! Rất cân đối và lành mạnh.';
        let progressPercent = Math.min(Math.max(((bmiNum - 15) / 20) * 100, 5), 95);
        
        if (bmiNum < 18.5) {
            status = 'Thiếu cân (Gầy)';
            statusClass = 'text-warning';
            advice = 'Thể trạng nhẹ cân đối với kích thước này. Cần bổ sung dinh dưỡng!';
        } else if (bmiNum >= 18.5 && bmiNum < 25) {
            status = 'Cân đối (Bình thường)';
            statusClass = 'text-success';
            advice = 'Chỉ số cơ thể mẫu mực! Đạt trạng thái cân đối hoàn hảo.';
        } else if (bmiNum >= 25 && bmiNum < 30) {
            status = 'Thừa cân nhẹ';
            statusClass = 'text-warning';
            advice = 'Chỉ số hơi cao so với mức chuẩn. Nên tăng cường vận động.';
        } else {
            status = 'Cảnh báo Béo phì';
            statusClass = 'text-danger';
            advice = 'Chỉ số phản ánh nguy cơ béo phì. Cần điều chỉnh thực đơn sớm!';
        }
        
        $('#bmiToolStatus').text(status).removeClass('text-success text-warning text-danger').addClass(statusClass);
        $('#bmiToolAdvice').text(advice);
        $('#bmiToolIndicatorBar').css('width', `${progressPercent}%`);
    }

    $(document).on('input', '#bmiToolHeightSlider, #bmiToolWeightSlider', updateBmiToolUI);

    $(document).on('click', '.btn-bmi-tool-adjust', function() {
        const target = $(this).data('target');
        const val = Number($(this).data('val'));
        
        if (target === 'height') {
            const current = Number($('#bmiToolHeightSlider').val());
            $('#bmiToolHeightSlider').val(current + val);
        } else if (target === 'weight') {
            const current = Number($('#bmiToolWeightSlider').val());
            $('#bmiToolWeightSlider').val(current + val);
        }
        updateBmiToolUI();
    });

    $(document).on('click', '#btnAssignToolToProfile', function() {
        const height = Number($('#bmiToolHeightSlider').val());
        const weight = Number($('#bmiToolWeightSlider').val());
        
        userProfile.height = height;
        userProfile.weight = weight;
        localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
        
        renderApp();
        showToast("Đã áp dụng chỉ số thử nghiệm làm thông số BMI chính của bạn!", "success");
    });

    // --- 2. PERSONAL PROFILE BMI EDITOR ---
    function updateBmiCalcUI() {
        const height = Number($('#bmiCalcHeightSlider').val()) || 175;
        const weight = Number($('#bmiCalcWeightSlider').val()) || 70;
        
        $('#bmiCalcHeightVal').text(`${height} cm`);
        $('#bmiCalcWeightVal').text(`${weight.toFixed(1)} kg`);
        
        const heightM = height / 100;
        const bmi = (weight / (heightM * heightM)).toFixed(1);
        const bmiNum = Number(bmi);
        
        $('#bmiCalcValue').text(bmi);
        
        let status = 'Đạt chuẩn (Bình thường)';
        let statusClass = 'text-success';
        let advice = 'Chỉ số hoạt động xuất sắc! Hãy tiếp tục duy trì chế độ lành mạnh.';
        let progressPercent = Math.min(Math.max(((bmiNum - 15) / 20) * 100, 5), 95);
        
        if (bmiNum < 18.5) {
            status = 'Thiếu cân (Gầy)';
            statusClass = 'text-warning';
            advice = 'Trạng thái nhẹ cân. Hãy tăng hàm lượng dinh dưỡng và tập sức mạnh để bồi bắp!';
        } else if (bmiNum >= 18.5 && bmiNum < 25) {
            status = 'Cân đối (Bình thường)';
            statusClass = 'text-success';
            advice = 'Chỉ số cơ thể lý tưởng! Bạn đang có một cơ thể vô cùng khỏe mạnh.';
        } else if (bmiNum >= 25 && bmiNum < 30) {
            status = 'Thừa cân nhẹ';
            statusClass = 'text-warning';
            advice = 'Cơ thể có xu hướng tích mỡ. Bạn nên bổ sung bài tập Cardio để thúc calo nhé!';
        } else {
            status = 'Cảnh báo Béo phì';
            statusClass = 'text-danger';
            advice = 'Chỉ số quá tải! Hãy tham vấn huấn luyện viên xây dựng lộ trình giảm cân cấp tốc.';
        }
        
        $('#bmiCalcStatus').text(status).removeClass('text-success text-warning text-danger').addClass(statusClass);
        $('#bmiCalcAdvice').text(advice);
        $('#bmiIndicatorBar').css('width', `${progressPercent}%`);
    }

    $(document).on('input', '#bmiCalcHeightSlider, #bmiCalcWeightSlider', updateBmiCalcUI);

    $(document).on('click', '.btn-bmi-adjust', function() {
        const target = $(this).data('target');
        const val = Number($(this).data('val'));
        
        if (target === 'height') {
            const current = Number($('#bmiCalcHeightSlider').val());
            $('#bmiCalcHeightSlider').val(current + val);
        } else if (target === 'weight') {
            const current = Number($('#bmiCalcWeightSlider').val());
            $('#bmiCalcWeightSlider').val(current + val);
        }
        updateBmiCalcUI();
    });

    $(document).on('click', '#btnSaveBmiCalc', function() {
        const height = Number($('#bmiCalcHeightSlider').val());
        const weight = Number($('#bmiCalcWeightSlider').val());
        
        userProfile.height = height;
        userProfile.weight = weight;
        localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
        
        renderApp();
        showToast("Đã tối ưu hóa chiều cao & cân nặng cốt lõi!");
    });

    // --- COMMUNITY GYM COMPANIONS ---
    const COMPANIONS_STORAGE_KEY = 'fittrack_companions_v2';
    let liveCompanions = [];

    const DEFAULT_COMPANIONS = [
        { id: 'c1', name: 'Trần Minh Tuấn', gender: 'Nam', height: 178, weight: 74, exercise: 'Chạy bộ Cardio', duration: 18, calories: 154 },
        { id: 'c2', name: 'Lê Thị Hương Giang', gender: 'Nữ', height: 162, weight: 48, exercise: 'Plank bụng', duration: 8, calories: 55 },
        { id: 'c3', name: 'Nguyễn Hải Đăng', gender: 'Nam', height: 182, weight: 88, exercise: 'Kéo xà đơn (Pull-ups)', duration: 25, calories: 340 },
        { id: 'c4', name: 'Phạm Ngọc Trinh', gender: 'Nữ', height: 165, weight: 51, exercise: 'Gập bụng (Crunches)', duration: 15, calories: 95 }
    ];

    function loadCompanions() {
        const stored = localStorage.getItem(COMPANIONS_STORAGE_KEY);
        if (stored) {
            liveCompanions = JSON.parse(stored);
        } else {
            liveCompanions = [...DEFAULT_COMPANIONS];
            localStorage.setItem(COMPANIONS_STORAGE_KEY, JSON.stringify(liveCompanions));
        }
        renderCompanions();
    }

    function renderCompanions() {
        const container = $('#companionsListContainer');
        if (!container.length) return;
        container.empty();

        $('#activeCompanionsCount').text(liveCompanions.length);

        liveCompanions.forEach((c) => {
            const heightM = c.height / 100;
            const bmi = (c.weight / (heightM * heightM)).toFixed(1);
            
            let status = 'Bình thường';
            let statusClass = 'text-success';
            if (bmi < 18.5) { status = 'Thiếu cân'; statusClass = 'text-warning'; }
            else if (bmi >= 25 && bmi < 30) { status = 'Thừa cân'; statusClass = 'text-warning'; }
            else if (bmi >= 30) { status = 'Béo phì'; statusClass = 'text-danger'; }

            const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(c.name)}&background=${c.gender === 'Nam' ? '10b981' : '9d00ff'}&color=fff&size=64`;

            const itemHtml = `
                <div class="companion-item glass-dark p-3 rounded-4 mb-3 d-flex align-items-center justify-content-between animate__animated animate__fadeIn" id="buddy-${c.id}" style="border: 1px solid rgba(255, 255, 255, 0.05); transition: all 0.3s ease;">
                    <div class="d-flex align-items-center gap-3">
                        <div class="position-relative">
                            <img src="${avatarUrl}" class="rounded-circle border border-neon-blue p-1" width="46" height="46" alt="${c.name}">
                            <span class="position-absolute bottom-0 end-0 bg-success border border-dark rounded-circle" style="width: 12px; height: 12px; animation: pulse 2s infinite;"></span>
                        </div>
                        <div>
                            <h6 class="fw-black mb-0 text-white flex-wrap d-flex align-items-center gap-2" style="font-size: 0.95rem;">
                                ${c.name}
                                <span class="badge bg-white-10 text-secondary x-small py-1" style="font-size: 0.65rem;">${c.gender}</span>
                            </h6>
                            <p class="x-small text-white-50 mb-1 style="font-size: 0.75rem;">
                                <span class="text-neon-blue">Chiều cao:</span> ${c.height}cm | 
                                <span class="text-neon-blue">Cân nặng:</span> ${c.weight}kg | 
                                <span class="${statusClass} fw-bold">BMI: ${bmi} (${status})</span>
                            </p>
                            <p class="x-small mb-0 text-secondary" style="font-size: 0.75rem;">
                                <i class="fas fa-running me-1 text-orange"></i> Đang tập: <strong class="text-white">${c.exercise}</strong> 
                                (<span class="text-neon-purple fw-bold buddy-time">${c.duration}ph</span> | <span class="text-neon-blue fw-bold buddy-cal">${c.calories} kcal</span>)
                            </p>
                        </div>
                    </div>
                    <div>
                        <button class="btn btn-dark-glass btn-sm rounded-pill py-2 px-3 btn-cheer ripple" data-id="${c.id}" data-name="${c.name}">
                            <i class="fas fa-fire text-orange me-1"></i> Cổ vũ
                        </button>
                    </div>
                </div>
            `;
            container.append(itemHtml);
        });
    }

    let simulationInterval = null;
    function startCompanionSimulation() {
        if (simulationInterval) clearInterval(simulationInterval);
        
        simulationInterval = setInterval(() => {
            if (liveCompanions.length === 0) return;
            const randIndex = Math.floor(Math.random() * liveCompanions.length);
            const companion = liveCompanions[randIndex];
            
            companion.duration += 1;
            companion.calories += Math.floor(Math.random() * 8) + 4;
            
            localStorage.setItem(COMPANIONS_STORAGE_KEY, JSON.stringify(liveCompanions));
            
            const element = $(`#buddy-${companion.id}`);
            if (element.length) {
                element.find('.buddy-time').text(`${companion.duration}ph`).addClass('text-warning');
                element.find('.buddy-cal').text(`${companion.calories} kcal`).addClass('text-warning');
                setTimeout(() => {
                    element.find('.buddy-time, .buddy-cal').removeClass('text-warning');
                }, 1000);
            }
        }, 5000);
    }

    $(document).on('click', '.btn-cheer', function() {
        const name = $(this).data('name');
        const count = Math.floor(Math.random() * 5) + 3;
        showToast(`Bạn đã truyền tiếp năng lượng thành công cho ${name}! +${count}% khí lực! 🔥`, 'success');
    });

    $(document).on('click', '#btnSubmitInviteCompanion', function() {
        const name = $('#compName').val().trim();
        const height = Number($('#compHeight').val());
        const weight = Number($('#compWeight').val());
        const gender = $('#compGender').val();
        const exercise = $('#compExercise').val().trim();
        
        if (!name || !exercise) {
            alert("Vui lòng nhập đầy đủ các thông tin của người tập!");
            return;
        }
        
        const newCompanion = {
            id: 'c_' + Date.now(),
            name: name,
            gender: gender,
            height: height,
            weight: weight,
            exercise: exercise,
            duration: 0,
            calories: 0
        };
        
        liveCompanions.unshift(newCompanion);
        localStorage.setItem(COMPANIONS_STORAGE_KEY, JSON.stringify(liveCompanions));
        renderCompanions();
        
        $('#inviteCompanionForm')[0].reset();
        bootstrap.Modal.getInstance($('#inviteCompanionModal')[0]).hide();
        showToast(`${name} đã gia nhập vào phòng tập của bạn!`, 'success');
    });

    function renderDashboard() {
        const filtered = getFilteredWorkouts();
        const totalWorkouts = filtered.length;
        const totalCal = filtered.reduce((sum, w) => sum + Number(w.TongCalo), 0);
        const totalTime = filtered.reduce((sum, w) => sum + Number(w.ThoiGian), 0);
        
        // Ensure weight is a valid number
        const latestWeight = (typeof userProfile.weight === 'number' && !isNaN(userProfile.weight)) ? userProfile.weight : 70;

        $('#statWorkouts').text(totalWorkouts);
        $('#statCalories').html(`${totalCal.toLocaleString()} <span class="text-secondary small">kcal</span>`);
        $('#statTime').html(`${totalTime.toLocaleString()} <span class="text-secondary small">Phút</span>`);
        $('#statWeight').html(`${latestWeight.toFixed(1)} <span class="text-secondary small">kg</span>`);

        updateGoalsUI();
    }

    function renderWorkoutGrid() {
        const filter = $('#filterType').val();
        const search = $('#globalSearch').val().toLowerCase();
        
        const filtered = workouts.filter(w => {
            const matchFilter = filter === 'Tất cả' || w.NhomCo === filter;
            const matchSearch = w.TenBaiTap.toLowerCase().includes(search) || w.NhomCo.toLowerCase().includes(search);
            return matchFilter && matchSearch;
        });

        const grid = $('#workoutsGrid');
        grid.empty();

        if (filtered.length === 0) {
            grid.html(`
                <div class="col-12 text-center py-5">
                    <p class="text-secondary">Không tìm thấy bài tập nào phù hợp.</p>
                </div>
            `);
            return;
        }

        filtered.forEach((w, index) => {
            const card = `
                <div class="col-md-6 col-lg-4 animate__animated animate__zoomIn" style="animation-delay: ${index * 0.1}s">
                    <div class="workout-card glass shadow-lg">
                        <div class="image-container">
                            <span class="workout-badge">${w.NhomCo}</span>
                            <img src="${w.HinhAnh}" class="workout-img" alt="${w.TenBaiTap}">
                            <div class="card-overlay">
                                <h5 class="fw-black mb-0 text-white">${w.TenBaiTap}</h5>
                            </div>
                        </div>
                        <div class="workout-content">
                            <div class="d-flex justify-content-between mb-3 text-secondary small fw-bold">
                                <span><i class="fas fa-fire text-orange me-1"></i> ${w.TongCalo} kcal</span>
                                <span><i class="fas fa-clock text-neon-blue me-1"></i> ${w.ThoiGian} min</span>
                            </div>
                            <p class="small text-white-50 line-clamp-2 mb-3">${w.GhiChu || 'Không có ghi chú.'}</p>
                            
                            <div class="plan-badge glass p-2 rounded-3 mb-4 text-center">
                                <span class="small fw-black text-neon-blue">${w.LoTrinhTapLuyen || 'Chưa thiết lập'}</span>
                            </div>

                            <div class="d-flex gap-2">
                                <button class="btn btn-dark-glass btn-sm flex-fill rounded-pill py-2 btn-edit" data-id="${w.id}">
                                    <i class="fas fa-edit me-1"></i> Sửa
                                </button>
                                <button class="btn btn-dark-glass btn-sm flex-fill rounded-pill py-2 text-danger btn-delete" data-id="${w.id}">
                                    <i class="fas fa-trash me-1"></i> Xóa
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            grid.append(card);
        });

        $('#workoutCountText').text(`Hiển thị ${filtered.length} bài tập`);
    }

    function updateCharts() {
        const ctx = document.getElementById('caloriesChart')?.getContext('2d');
        if (!ctx) return;

        const filtered = getFilteredWorkouts();
        const last7 = filtered.slice(-7);
        const labels = last7.map((w, i) => `Buổi ${i + 1}`);
        const data = last7.map(w => w.TongCalo);

        if (caloriesChart) caloriesChart.destroy();

        caloriesChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Calories',
                    data: data,
                    borderColor: '#00f2ff',
                    backgroundColor: 'rgba(0, 242, 255, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#00f2ff',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                onClick: (e, elements) => {
                    if (elements.length > 0) {
                        const index = elements[0].index;
                        const currentVal = last7[index].TongCalo;
                        const newVal = prompt(`Nhập Calories mới cho buổi thứ ${index + 1}:`, currentVal);
                        if (newVal !== null && !isNaN(newVal)) {
                            last7[index].TongCalo = Number(newVal);
                            localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
                            setTimeout(() => {
                                renderApp();
                                showToast('Đã cập nhật Calories từ biểu đồ!');
                            }, 10);
                        }
                    }
                },
                plugins: { legend: { display: false } },
                scales: {
                    x: { ticks: { color: 'rgba(255,255,255,0.5)' }, grid: { display: false } },
                    y: { ticks: { color: 'rgba(255,255,255,0.5)' }, grid: { color: 'rgba(255,255,255,0.05)' } }
                }
            }
        });
    }

    // --- PROFILE MANAGEMENT ---
    const PROFILE_KEY = 'fittrack_profile_v1';
    let userProfile = {
        name: 'Fit Hunter',
        email: 'hunter@fittrack.com',
        height: 175,
        weight: 70,
        age: 25
    };

    function loadProfile() {
        const data = localStorage.getItem(PROFILE_KEY);
        if (data) {
            userProfile = JSON.parse(data);
        }
        updateProfileUI();
    }

    function updateProfileUI() {
        $('#profName').val(userProfile.name);
        $('#profEmail').val(userProfile.email);
        $('#profHeight').val(userProfile.height);
        $('#profWeight').val(userProfile.weight);
        $('#profAge').val(userProfile.age);
        $('#profileNameDisp').text(userProfile.name);
        $('.user-profile span').text(userProfile.name);
        
        // Sync custom live calculator inputs
        $('#bmiCalcHeightSlider').val(userProfile.height);
        $('#bmiCalcWeightSlider').val(userProfile.weight);
        updateBmiCalcUI();

        // Setup initial values for tool calculator once if not set
        if (!$('#bmiToolHeightSlider').data('initialized')) {
            $('#bmiToolHeightSlider').val(userProfile.height);
            $('#bmiToolWeightSlider').val(userProfile.weight);
            $('#bmiToolHeightSlider').data('initialized', true);
            updateBmiToolUI();
        }

        // Calculate BMI
        const heightM = userProfile.height / 100;
        const bmi = (userProfile.weight / (heightM * heightM)).toFixed(1);
        $('#bmiValue, #sidebarBmiValue').text(bmi);
        
        let status = 'Bình thường';
        let colorClass = 'bg-success';
        if (bmi < 18.5) { status = 'Thiếu cân'; colorClass = 'bg-warning'; }
        else if (bmi >= 25 && bmi < 30) { status = 'Thừa cân'; colorClass = 'bg-warning'; }
        else if (bmi >= 30) { status = 'Béo phì'; colorClass = 'bg-danger'; }
        
        $('#bmiStatus, #sidebarBmiStatus').text(status).removeClass('bg-success bg-warning bg-danger').addClass(colorClass);
    }

    $('#btnSaveProfile').click(function() {
        userProfile = {
            name: $('#profName').val(),
            email: $('#profEmail').val(),
            height: Number($('#profHeight').val()),
            weight: Number($('#profWeight').val()),
            age: Number($('#profAge').val())
        };
        localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
        updateProfileUI();
        showToast('Cập nhật hồ sơ thành công!');
    });

    // --- EVENTS ---

    // Tab Switching
    $('.nav-link').click(function(e) {
        if ($(this).attr('data-tab')) {
            e.preventDefault();
            $('.nav-link').removeClass('active');
            $(this).addClass('active');
            
            const tabId = $(this).attr('data-tab');
            $('.tab-content').addClass('d-none');
            $(`#tab${tabId.charAt(0).toUpperCase() + tabId.slice(1)}`).removeClass('d-none');
            
            // Update Header Title
            const tabNames = {
                'dashboard': 'DASHBOARD',
                'workouts': 'BÀI TẬP',
                'progress': 'TIẾN ĐỘ',
                'schedule': 'LỊCH TRÌNH',
                'profile': 'HỒ SƠ',
                'settings': 'CÀI ĐẶT'
            };
            $('#activeTabName').text(tabNames[tabId] || 'FITTRACK');
            
            if (tabId === 'dashboard') updateCharts();
            if (tabId === 'progress') renderProgress();
            if (tabId === 'schedule') renderSchedule();
            if (tabId === 'profile') loadProfile();
        }
    });

    // Handle Form Submit
    $('#btnSave').click(function() {
        const data = {
            id: $('#workoutId').val(),
            TenBaiTap: $('#name').val(),
            NhomCo: $('#muscle').val(),
            ThoiGian: Number($('#time').val()) || 0,
            TongCalo: Number($('#calories').val()) || 0,
            LoaiBaiTap: $('#type').val(),
            CanNangHienTai: Number($('#currentWeight').val()) || 0,
            MucTieuCanNang: Number($('#targetWeight').val()) || 0,
            HinhAnh: $('#image').val(),
            LoTrinhTapLuyen: $('#plan').val(),
            GhiChu: $('#note').val()
        };

        if (!data.TenBaiTap) {
            alert('Vui lòng nhập tên bài tập!');
            return;
        }

        saveWorkout(data);
    });

    // Handle Delete
    $(document).on('click', '.btn-delete', function() {
        const id = $(this).attr('data-id');
        deleteWorkout(id);
    });

    // Handle Edit (Fill Modal)
    $(document).on('click', '.btn-edit', function() {
        const id = $(this).attr('data-id');
        const w = workouts.find(item => String(item.id) === String(id));
        if (w) {
            $('#modalTitle').text('CHỈNH SỬA BÀI TẬP');
            $('#workoutId').val(w.id);
            $('#name').val(w.TenBaiTap);
            $('#muscle').val(w.NhomCo);
            $('#time').val(w.ThoiGian);
            $('#calories').val(w.TongCalo);
            $('#type').val(w.LoaiBaiTap);
            $('#currentWeight').val(w.CanNangHienTai);
            $('#targetWeight').val(w.MucTieuCanNang);
            $('#image').val(w.HinhAnh);
            $('#plan').val(w.LoTrinhTapLuyen);
            $('#note').val(w.GhiChu);
            
            new bootstrap.Modal($('#workoutModal')[0]).show();
        }
    });

    // Global Search & Filter
    $('#globalSearch, #filterType').on('input change', renderWorkoutGrid);

    // Sidebar on mobile
    $('.btn-icon:first').click(() => $('.sidebar').toggleClass('show'));

    // Fix Modal - Clear form when clicking Add
    $('#btnAddWorkout').click(function() {
        $('#workoutForm')[0].reset();
        $('#workoutId').val('');
        $('#modalTitle').text('BÀI TẬP MỚI');
    });

    // Ripple effect implementation
    $(document).on('click', '.ripple', function(e) {
        const $this = $(this);
        const $ripple = $('<span class="ripple-effect"></span>');
        const diameter = Math.max($this.outerWidth(), $this.outerHeight());
        const radius = diameter / 2;

        $ripple.css({
            width: `${diameter}px`,
            height: `${diameter}px`,
            left: `${e.pageX - $this.offset().left - radius}px`,
            top: `${e.pageY - $this.offset().top - radius}px`
        });

        $this.append($ripple);
        setTimeout(() => $ripple.remove(), 600);
    });

    // Toast Notification Utility
    function showToast(message, type = 'success') {
        const icon = type === 'success' ? 'check-circle' : 'exclamation-circle';
        const toastHtml = `
            <div class="toast align-items-center text-white bg-${type} border-0 shadow-lg mb-2" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="d-flex">
                    <div class="toast-body d-flex align-items-center gap-2">
                        <i class="fas fa-${icon}"></i> ${message}
                    </div>
                </div>
            </div>
        `;
        const $toast = $(toastHtml).appendTo('#toastContainer');
        const toast = new bootstrap.Toast($toast[0], { delay: 3000 });
        toast.show();
        $toast.on('hidden.bs.toast', () => $toast.remove());
    }

    // --- GOALS MANAGEMENT ---
    const GOALS_KEY = 'fittrack_goals_v1';
    let userGoals = {
        weight: 70,
        calories: 2500,
        time: 60
    };

    function loadGoals() {
        const data = localStorage.getItem(GOALS_KEY);
        if (data) {
            userGoals = JSON.parse(data);
        }
        updateGoalsUI();
    }

    function updateGoalsUI() {
        $('#targetWeightDisp').text(userGoals.weight.toFixed(1));
        $('#inputGoalWeight').val(userGoals.weight);
        $('#inputGoalCal').val(userGoals.calories);
        
        const currentWeight = userProfile.weight;
        const targetWeight = userGoals.weight;
        
        // If manual progress exists, use it. Otherwise calculate.
        let progress = 0;
        if (userGoals.manualProgress !== undefined && userGoals.manualProgress !== null) {
            progress = userGoals.manualProgress;
        } else {
            const startWeight = workouts.length > 0 ? workouts[workouts.length-1].CanNangHienTai : (currentWeight > targetWeight ? currentWeight + 5 : currentWeight - 5);
            const totalGap = Math.abs(startWeight - targetWeight);
            const currentProgress = Math.abs(startWeight - currentWeight);
            progress = totalGap > 0 ? (currentProgress / totalGap) * 100 : 100;
        }
        
        progress = Math.min(Math.max(progress, 0), 100);
        $('#progressBar').css('width', `${progress}%`);
        $('#progressText').text(`${Math.round(progress)}%`);
        $('#currentWeightDisp').text(currentWeight.toFixed(1));
        $('#statProgress').text(`${Math.round(progress)}%`);
    }

    $('#btnSaveGoals').click(function() {
        userGoals = {
            weight: Number($('#inputGoalWeight').val()),
            calories: Number($('#inputGoalCal').val()),
            time: 60 // default for now
        };
        localStorage.setItem(GOALS_KEY, JSON.stringify(userGoals));
        updateGoalsUI();
        showToast('Mục tiêu đã được cập nhật!');
    });

    // --- CHART TIME FILTERING ---
    let currentTimeLimit = 'all';

    $('.btn-time-filter').click(function() {
        $('.btn-time-filter').removeClass('btn-neon-blue').addClass('btn-dark-glass');
        $(this).removeClass('btn-dark-glass').addClass('btn-neon-blue');
        currentTimeLimit = $(this).data('days');
        renderApp();
    });

    function getFilteredWorkouts() {
        if (currentTimeLimit === 'all') return workouts;
        const limitDate = new Date();
        limitDate.setDate(limitDate.getDate() - Number(currentTimeLimit));
        // Note: Our "workouts" don't have date fields by default yet in this template, 
        // let's assume the last N workouts or add a date field to future ones.
        // For now, let's just slice the array as a proxy for time if no date exists.
        const count = currentTimeLimit === '7' ? 7 : 30;
        return workouts.slice(-count);
    }

    // --- THEME MANAGEMENT ---
    const THEME_KEY = 'fittrack_theme';
    function initTheme() {
        const theme = localStorage.getItem(THEME_KEY);
        if (theme === 'light') {
            $('body').addClass('light-mode');
            $('#themeToggle').prop('checked', false);
            $('#themeIcon').removeClass('fa-moon').addClass('fa-sun');
        }
    }

    function toggleTheme() {
        if ($('body').hasClass('light-mode')) {
            $('body').removeClass('light-mode');
            $('#themeToggle').prop('checked', true);
            $('#themeIcon').removeClass('fa-sun').addClass('fa-moon');
            localStorage.setItem(THEME_KEY, 'dark');
        } else {
            $('body').addClass('light-mode');
            $('#themeToggle').prop('checked', false);
            $('#themeIcon').removeClass('fa-moon').addClass('fa-sun');
            localStorage.setItem(THEME_KEY, 'light');
        }
    }

    $('#themeToggle').change(toggleTheme);
    $('#themeToggleBtn').click(toggleTheme);

    // --- QUICK ADJUSTMENT BUTTONS ---
    $(document).on('click', '.btn-adj', function() {
        const type = $(this).data('type');
        const val = Number($(this).data('val'));
        
        if (type === 'weight') {
            userProfile.weight = Math.round((userProfile.weight + val) * 10) / 10;
            localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
            updateProfileUI();
        } else if (type === 'workouts') {
            if (val > 0) {
                // Add new mock workout
                const newWorkout = {
                    id: Date.now(),
                    TenBaiTap: 'Buổi tập mới',
                    NhomCo: 'Toàn thân',
                    ThoiGian: 45,
                    TongCalo: 300,
                    LoaiBaiTap: 'Manual',
                    CanNangHienTai: userProfile.weight,
                    MucTieuCanNang: userGoals.weight,
                    HinhAnh: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200',
                    LoTrinhTapLuyen: 'Cập nhật nhanh',
                    GhiChu: ''
                };
                workouts.push(newWorkout);
            } else if (workouts.length > 0) {
                workouts.pop();
            }
            localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
        } else {
            // Adjust current day's fake workout or last workout
            if (workouts.length === 0) {
                // Create skeleton if empty
                workouts.push({
                    id: Date.now(),
                    TenBaiTap: 'Tăng cường',
                    NhomCo: 'Khác',
                    ThoiGian: 0,
                    TongCalo: 0,
                    LoaiBaiTap: 'Manual',
                    CanNangHienTai: userProfile.weight,
                    MucTieuCanNang: userGoals.weight,
                    HinhAnh: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200',
                    LoTrinhTapLuyen: 'Chỉnh sửa nhanh',
                    GhiChu: ''
                });
            }
            
            const last = workouts[workouts.length - 1];
            if (type === 'calories') last.TongCalo = Math.max(0, last.TongCalo + val);
            if (type === 'time') last.ThoiGian = Math.max(0, last.ThoiGian + val);
            
            localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
        }
        
        renderApp();
    });

    $(document).on('click', '.stat-value-editable', function() {
        const type = $(this).data('type');
        let currentVal = 0;
        let promptText = "";
        
        if (type === 'weight') {
            currentVal = userProfile.weight;
            promptText = "Nhập cân nặng hiện tại (kg):";
        } else if (type === 'calories' || type === 'time') {
            const last = workouts[workouts.length - 1] || {};
            currentVal = type === 'calories' ? (last.TongCalo || 0) : (last.ThoiGian || 0);
            promptText = type === 'calories' ? "Nhập calories buổi tập mới nhất (kcal):" : "Nhập thời gian buổi tập mới nhất (phút):";
        } else if (type === 'workouts') {
            currentVal = workouts.length;
            promptText = "Số buổi tập không thể sửa trực tiếp, hãy thêm bài tập mới.";
            showToast(promptText);
            return;
        }

        const newVal = prompt(promptText, currentVal);
        if (newVal !== null && newVal.trim() !== "" && !isNaN(newVal)) {
            const num = Number(newVal);
            if (type === 'weight') {
                userProfile.weight = num;
                localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
                updateProfileUI();
            } else {
                if (workouts.length === 0) {
                    workouts.push({ id: Date.now(), TenBaiTap: 'Cập nhật nhanh', NhomCo: 'Khác', ThoiGian: 0, TongCalo: 0, LoaiBaiTap: 'Manual', CanNangHienTai: userProfile.weight, MucTieuCanNang: userGoals.weight, HinhAnh: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200', LoTrinhTapLuyen: 'Chỉnh sửa nhanh', GhiChu: '' });
                }
                const last = workouts[workouts.length - 1];
                if (type === 'calories') last.TongCalo = num;
                if (type === 'time') last.ThoiGian = num;
                localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
            }
            renderApp();
            showToast('Đã cập nhật chỉ số thành công!');
        }
    });

    // --- QUICK ACTION LOGIC ---
    $('#btnUpdateQuick').click(function() {
        const calStr = $('#quickCal').val();
        const timeStr = $('#quickTime').val();
        const weightStr = $('#quickWeight').val();

        if (calStr !== "" || timeStr !== "") {
            const cal = Number(calStr) || 0;
            const time = Number(timeStr) || 0;
            
            // Create a quick entry
            const quickEntry = {
                id: Date.now(),
                TenBaiTap: 'Cập nhật nhanh',
                NhomCo: 'Khác',
                ThoiGian: time,
                TongCalo: cal,
                LoaiBaiTap: 'Manual',
                CanNangHienTai: weightStr !== "" ? Number(weightStr) : userProfile.weight,
                MucTieuCanNang: userGoals.weight,
                HinhAnh: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200',
                LoTrinhTapLuyen: 'Cập nhật thủ công',
                GhiChu: 'Dữ liệu được thêm từ Dashboard'
            };
            workouts.push(quickEntry);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
        }

        if (weightStr !== "") {
            userProfile.weight = Number(weightStr);
            localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
            updateProfileUI();
        }

        $('#quickCal, #quickTime, #quickWeight').val('');
        renderApp();
        showToast('Đã cập nhật chỉ số thành công!');
    });

    // --- RESET DATA ---
    $('#btnResetData').click(function() {
        if (confirm('CẢNH BÁO: Hành động này sẽ xóa toàn bộ dữ liệu tập luyện và hồ sơ của bạn. Bạn có chắc chắn không?')) {
            localStorage.clear();
            location.reload();
        }
    });

    // --- INITIALIZE ---
    fetchWorkouts();
    loadProfile();
    loadGoals();
    loadSchedule();
    loadCompanions();
    startCompanionSimulation();
    initTheme();
    $('#currentDate').text('Cập nhật lúc: ' + new Date().toLocaleDateString('vi-VN'));
});
