# Projeto Services - Fullstack (exemplo)
## Como usar

1. Copie `backend/.env.example` para `backend/.env` e ajuste `DATABASE_URL` e `JWT_SECRET`.
2. No diretório `backend` rode:
   ```bash
   npm install
   npm run dev
   ```
3. Abra `frontend/login.html` no navegador (ou sirva com um servidor estático).

## Endpoints importantes implementados:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/categorias

Os demais endpoints estão como placeholders e podem ser implementados facilmente usando o mesmo padrão.