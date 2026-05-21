/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Workout {
  id: string;
  TenBaiTap: string;
  LoaiBaiTap: string;
  NhomCo: string;
  ThoiGian: number; // minutes
  TongCalo: number;
  HinhAnh: string;
  GhiChu: string;
  CanNangHienTai: number;
  MucTieuCanNang: number;
  LoTrinhTapLuyen: string;
  NgayTap: string; // ISO date string
}

export type MuscleGroup = 
  | 'Ngực' 
  | 'Lưng' 
  | 'Chân' 
  | 'Vai' 
  | 'Tay' 
  | 'Bụng' 
  | 'Toàn thân' 
  | 'Tim mạch';

export const MUSCLE_GROUPS: MuscleGroup[] = [
  'Ngực', 'Lưng', 'Chân', 'Vai', 'Tay', 'Bụng', 'Toàn thân', 'Tim mạch'
];

export interface DashboardStats {
  totalWorkouts: number;
  totalCalories: number;
  totalTime: number;
  currentWeight: number;
  targetWeight: number;
  progress: number;
}
