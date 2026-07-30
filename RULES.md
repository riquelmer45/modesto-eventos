# Regras do Projeto — Modesto Eventos

## Stack Obrigatória

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS v4**
- **shadcn/ui** — utilizar componentes do shadcn/ui sempre que possível
- **lucide-react** — utilizar ícones do Lucide sempre que possível
- **pnpm** — gerenciador de pacotes

## Diretrizes de Componentes

1. **Componentização React**: Todo código deve ser escrito como componentes React. Evitar lógica inline no `page.tsx` — extrair para componentes separados na pasta `@/components/`.

2. **shadcn/ui優先**: Sempre que houver um componente shadcn/ui que atenda à necessidade (Button, Card, Input, Accordion, Sheet/Navigation, etc.), utilizá-lo em vez de criar do zero. Customizar via `className` ou `variants` quando necessário.

3. **Lucide Icons**: Usar ícones do pacote `lucide-react` para todas as necessidades de iconografia. Não usar SVGs inline, emojis ou outros pacotes de ícone.

4. **Estrutura de diretórios**:

   ```
   components/
     ui/          # Componentes gerados pelo shadcn/ui
     layout/      # Header, Footer, WhatsAppButton
     sections/    # Hero, Services, About, Contact
   lib/
     utils.ts     # Utilitário cn() do shadcn/ui
   ```

5. **Design System**: Seguir o `DESIGN.md` como referência visual adaptado para a marca Modesto Eventos:
   - Paleta de cores: tons quentes neutros (#f2f0eb, #edebe9) como canvas, verde escuro (#1E3932) para banners e footer
   - Botões pill (border-radius: 50px) com scale(0.95) no active
   - Tipografia com tracking negativo (-0.01em)
   - Sombras em camadas (2-3 shadows de baixa opacidade)
   - Sem gradientes — sistema de color-block

6. **Manutenção**:
   - Não adicionar comentários no código
   - Seguir convenções do Tailwind v4 (@theme inline, @import "tailwindcss")
   - Não usar @tailwind directives ou tailwind.config.ts
   - Path alias @/* mapeia para a raiz do projeto
