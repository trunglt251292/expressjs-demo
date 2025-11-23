/**
 * Example DTO (Data Transfer Object)
 * Định nghĩa cấu trúc dữ liệu cho request/response
 */

/**
 * DTO cho request tạo mới example
 */
export interface CreateExampleDto {
  name: string;
  description?: string;
  status?: string;
}

/**
 * DTO cho request cập nhật example
 */
export interface UpdateExampleDto {
  name?: string;
  description?: string;
  status?: string;
}

/**
 * DTO cho response example
 */
export interface ExampleResponseDto {
  id: string;
  name: string;
  description?: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * DTO cho query parameters
 */
export interface QueryExampleDto {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

