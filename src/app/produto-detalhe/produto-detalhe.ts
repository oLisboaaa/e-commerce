import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Produto } from '../produto/produto';

@Component({
  selector: 'app-produto-detalhe',
  standalone: false,
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css'
})
export class ProdutoDetalhe implements OnInit {
  produtoId: number | null = null;
  produto = { nome: '', preco: 0, descricao: '', emEstoque: false };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.produtoId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.produtoId) {
      this.produto = {
        nome: 'Produto ' + this.produtoId,
        preco: 100 + this.produtoId,
        descricao: 'Descrição do Produto ' + this.produtoId,
        emEstoque: this.produtoId % 2 === 0
      };
    }
  }

}
