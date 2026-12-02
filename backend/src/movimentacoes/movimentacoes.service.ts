import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovimentacaoDto } from './dto/create-movimentacao.dto';

@Injectable()
export class MovimentacoesService {
  constructor(private prisma: PrismaService) {}

  listar() {
    return this.prisma.movimentacao.findMany({
      orderBy: { criadoEm: 'desc' }, // mais recente primeiro
      include: { produto: { include: { categoria: true } } },
    });
  }

  async criar(dados: CreateMovimentacaoDto) {
    const produto = await this.prisma.produto.findUnique({ where: { id: dados.produtoId } });
    if (!produto) {
      throw new NotFoundException(`Produto ${dados.produtoId} não encontrado`);
    }

    if (dados.tipo === 'SAIDA' && dados.quantidade > produto.quantidade) {
      throw new BadRequestException(
        `Estoque insuficiente. Disponível: ${produto.quantidade}, solicitado: ${dados.quantidade}`,
      );
    }

    // $transaction: as duas operações são gravadas juntas, ou nenhuma é gravada
    // (o estoque é atualizado primeiro para a resposta já trazer o produto atualizado)
    const [, movimentacao] = await this.prisma.$transaction([
      this.prisma.produto.update({
        where: { id: dados.produtoId },
        data: {
          quantidade:
            dados.tipo === 'ENTRADA' ? { increment: dados.quantidade } : { decrement: dados.quantidade },
        },
      }),
      this.prisma.movimentacao.create({
        data: dados,
        include: { produto: { include: { categoria: true } } },
      }),
    ]);
    return movimentacao;
  }
}
