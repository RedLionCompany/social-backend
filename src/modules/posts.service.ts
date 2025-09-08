import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async listOthers(userId: number, page = 1, size = 10) {
    const [items, total] = await Promise.all([
      this.prisma.post.findMany({
        where: { authorId: { not: userId } },
        include: {
          author: { select: { alias: true } },
          _count: { select: { likes: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * size,
        take: size,
      }),
      this.prisma.post.count({ where: { authorId: { not: userId } } }),
    ]);

    return { items, total, page, size };
  }

  create(authorId: number, message: string) {
    return this.prisma.post.create({ data: { authorId, message } });
  }

  async like(userId: number, postId: number) {
    try {
      await this.prisma.like.create({ data: { userId, postId } });
      return { ok: true };
    } catch {
      return { ok: true }; 
    }
  }
}
