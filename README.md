# Desafio de entrevista para NTT para construção de um Teste Sistema Simples de Artigos.

## Uso do sistema
### Inicie os containers
git clone <url-do-repositorio>
cd desafio-ntt

## Inicie os containers
docker-compose up -d

### Rotas da API

Todas as rotas requerem autenticação via Bearer Token.

##### Login

Rota pública para autenticação de usuários.

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "root@admin.com",
  "password": "root"
}
```

##### Criar Usuário

```http
POST /api/users
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Luan Teste",
  "email": "luan@teste.com",
  "password": "senha123",
  "permissionId": "uuid-da-permissao"
}
```

##### Listar Todos os Usuários

```http
GET /api/users
Authorization: Bearer {token}
```

##### Atualizar Usuário

```http
PATCH /api/users/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Luan Teste Atualizado",
  "email": "luan.novo@example.com",
  "password": "novaSenha123",
  "permissionId": "uuid-da-nova-permissao"
}
```

##### Deletar Usuário

```http
DELETE /api/users/{id}
Authorization: Bearer {token}
```


#### Artigos

##### Criar Artigo

Requer permissão: **admin** ou **editor**

```http
POST /api/articles
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Meu Primeiro Artigo",
  "content": "Este é o conteúdo do meu artigo!"
}
```
##### Listar Todos os Artigos

Requer permissão: **admin**, **editor** ou **reader**

```http
GET /api/articles
Authorization: Bearer {token}
```

##### Buscar Artigo por ID

Requer permissão: **admin**, **editor** ou **reader**

```http
GET /api/articles/{id}
Authorization: Bearer {token}
```

##### Atualizar Artigo

Requer permissão: **admin** ou **editor**

```http
PATCH /api/articles/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Título Atualizado",
  "content": "Conteúdo atualizado do artigo!"
}
```
##### Deletar Artigo

Requer permissão: **admin** ou **editor**

```http
DELETE /api/articles/{id}
Authorization: Bearer {token}
```

##### Listar Todas as Permissões

```http
GET /api/permissions
Authorization: Bearer {token}
```

##### Buscar Permissão por ID

```http
GET /api/permissions/{id}
Authorization: Bearer {token}
```

---
