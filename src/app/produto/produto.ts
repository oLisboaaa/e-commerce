import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produto',
  standalone: false,
  templateUrl: './produto.html',
  styleUrl: './produto.css'
})
export class Produto {

  produtos = [
    { id: 1, nome: 'Produto 1', preco: 99.99, descricao: 'Descrição do produto 1', emEstoque: true, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcka4gSK-wzLGE0rDBwiV-Zx_BEkxoYURtow&s' },
    { id: 2, nome: 'Produto 2', preco: 199.99, descricao: 'Descrição do produto 2', emEstoque: false, img: 'https://droper-media.us-southeast-1.linodeobjects.com/271202319641807.webp' },
    { id: 3, nome: 'Produto 3', preco: 49.99, descricao: 'Descrição do produto 3', emEstoque: true, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMIwNqVEsBwhKH8ewQ9jqRk1nUYAR2I1sCdg&s' }
  ];

  constructor(private router: Router) { }

  comprar(produtoId: number) {
    this.router.navigate([`/produto-detalhe/${produtoId}`]);
  }
}
