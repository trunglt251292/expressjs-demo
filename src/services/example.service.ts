import {
  CreateExampleDto,
  UpdateExampleDto,
  QueryExampleDto,
  ExampleResponseDto,
} from '../dto';
import { Example, ExampleDocument } from '../models';

/**
 * Example service
 * Service mẫu để tham khảo
 * Chứa business logic
 */
export class ExampleService {
  /**
   * Lấy tất cả examples
   */
  static async getAll(query?: QueryExampleDto): Promise<ExampleResponseDto[]> {
    const page = query?.page || 1;
    const limit = query?.limit || 10;
    const skip = (page - 1) * limit;

    // Build filter
    const filter: any = {};
    if (query?.search) {
      filter.name = { $regex: query.search, $options: 'i' };
    }
    if (query?.status) {
      filter.status = query.status;
    }

    const examples = await Example.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .lean();

    return examples.map(this.mapToResponseDto);
  }

  /**
   * Lấy example theo ID
   */
  static async getById(id: string): Promise<ExampleResponseDto | null> {
    const example = await Example.findById(id).lean();
    if (!example) {
      return null;
    }
    return this.mapToResponseDto(example);
  }

  /**
   * Tạo mới example
   */
  static async create(
    createDto: CreateExampleDto
  ): Promise<ExampleResponseDto> {
    const example = new Example({
      name: createDto.name,
      description: createDto.description,
      status: createDto.status || 'active',
    });

    const savedExample = await example.save();
    return this.mapToResponseDto(savedExample.toObject());
  }

  /**
   * Cập nhật example
   */
  static async update(
    id: string,
    updateDto: UpdateExampleDto
  ): Promise<ExampleResponseDto | null> {
    const example = await Example.findByIdAndUpdate(
      id,
      { ...updateDto },
      { new: true, runValidators: true }
    ).lean();

    if (!example) {
      return null;
    }
    return this.mapToResponseDto(example);
  }

  /**
   * Xóa example
   */
  static async delete(id: string): Promise<boolean> {
    const result = await Example.findByIdAndDelete(id);
    return !!result;
  }

  /**
   * Map ExampleDocument sang ExampleResponseDto
   */
  private static mapToResponseDto(
    doc: ExampleDocument | any
  ): ExampleResponseDto {
    return {
      id: doc._id.toString(),
      name: doc.name,
      description: doc.description,
      status: doc.status,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };
  }
}

