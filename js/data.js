/* =====================================================================
   DADOS DO SITE — edite aqui, sem mexer na lógica de renderização.
   ---------------------------------------------------------------------
   Cada lista alimenta uma seção:
     links    → seção LINKS    (lista à esquerda + painel de detalhes)
     contacts → seção CONTATO  (mesma interface)

   Campos de links e contacts
     id           identificador único (sem espaços)
     name         nome exibido
     category     categoria exibida abaixo do nome
     description  texto do painel de detalhes
     url          destino real (https://…, mailto:…). Se faltar, o item
                  só aparece se tiver "copy".
     icon         nome do ícone (veja js/icons.js → SITE_ICONS.names)
     status       opcional: texto de status exibido no painel
     actionLabel  texto do botão principal
     value        opcional: endereço/identificador exibido (e copiado)
     copy         opcional: true (copia "value") ou { label, value }
     extra        opcional: [{ label, value }] linhas adicionais

   Itens com URL inválida (por exemplo "javascript:") são ignorados.
   ===================================================================== */
window.SITE_DATA = {

  links: [
    {
      id: 'github',
      name: 'GitHub',
      category: 'Código / Repositórios',
      description: 'Perfil no GitHub com meus repositórios e projetos.',
      url: 'https://github.com/pabvv83',
      icon: 'code',
      actionLabel: 'Visitar perfil'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      category: 'Redes sociais',
      description: 'Perfil no TikTok.',
      url: 'https://www.tiktok.com/@pabvv83',
      icon: 'broadcast',
      actionLabel: 'Visitar perfil'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      category: 'Redes sociais',
      description: 'Perfil no Instagram.',
      url: 'https://www.instagram.com/pabvv83/',
      icon: 'broadcast',
      actionLabel: 'Visitar perfil'
    },
    {
      id: 'discord',
      name: 'Discord',
      category: 'Comunidade',
      description: 'Convite para o servidor no Discord.',
      url: 'https://discord.gg/v5CU5KkbAf',
      icon: 'chat',
      actionLabel: 'Abrir convite'
    },
    {
      id: 'playlist',
      name: 'Playlist',
      category: 'Música',
      description: 'Playlist no Spotify.',
      url: 'https://open.spotify.com/playlist/1xRUuGs2ocvIIIJN2SB4fG',
      icon: 'music',
      actionLabel: 'Abrir playlist'
    },
    {
      id: 'steam',
      name: 'Steam',
      category: 'Jogos',
      description: 'Perfil na Steam.',
      url: 'https://steamcommunity.com/id/pabvv/',
      icon: 'game',
      actionLabel: 'Visitar perfil'
    }
  ],

  contacts: [
    {
      id: 'email',
      name: 'E-mail',
      category: 'Mensagem direta',
      description: 'Envie uma mensagem por e-mail.',
      value: 'pabvv@proton.me',
      url: 'mailto:pabvv@proton.me',
      icon: 'mail',
      actionLabel: 'Enviar e-mail',
      copy: true
    },
    {
      id: 'discord',
      name: 'Discord',
      category: 'Mensageiro',
      description: 'Usuário no Discord.',
      value: 'pabvv',
      icon: 'chat',
      // Sem link: o botão copia o usuário.
      copy: { label: 'Copiar usuário' }
    },
    {
      id: 'github',
      name: 'GitHub',
      category: 'Código / Repositórios',
      description: 'Perfil no GitHub.',
      value: 'github.com/pabvv83',
      url: 'https://github.com/pabvv83',
      icon: 'code',
      actionLabel: 'Visitar perfil'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      category: 'Redes sociais',
      description: 'Perfil no Instagram.',
      url: 'https://www.instagram.com/pabvv83/',
      icon: 'broadcast',
      actionLabel: 'Visitar perfil'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      category: 'Redes sociais',
      description: 'Perfil no TikTok.',
      url: 'https://www.tiktok.com/@pabvv83',
      icon: 'broadcast',
      actionLabel: 'Visitar perfil'
    }
  ]
};
