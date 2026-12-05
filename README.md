# Portfólio de Ana Carolina Sá

Portfólio bilíngue sobre desenvolvimento full stack, microsserviços e IA generativa. A versão em português fica na raiz do site e a versão em inglês em `/en/`. O tema segue a configuração do dispositivo até que a pessoa escolha um tema.

[Ver o portfólio](https://accoelhos.github.io/portfolio-ana-carolina/)

## Rodar localmente

O site usa HTML, CSS e JavaScript, sem dependências de execução. Com Node.js e Python instalados, execute na raiz do projeto.

```sh
node build.mjs
python -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Abra [localhost:8080](http://localhost:8080/). Edite `content.mjs` para atualizar o conteúdo nos dois idiomas. O script `build.mjs` gera as duas páginas estáticas em `docs/`. O GitHub Pages publica esse diretório a partir da branch `main`.
