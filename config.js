// Personalize os textos e adicione quantas fotos quiser.
window.SIMONE_CONFIG = {
  historia: [
    'Simone, quando penso na nossa história, percebo que ela é feita de muito mais do que grandes acontecimentos. É feita de cada conversa, de cada sorriso, dos pequenos gestos de carinho e de todos os momentos que escolhemos compartilhar.',
    'Entre os dias leves e aqueles que exigem um pouco mais de nós, seguimos construindo algo nosso. Gosto de olhar para o que já vivemos e imaginar tudo o que ainda podemos viver juntos. Ter você ao meu lado torna essa caminhada especial.',
    'Hoje, no seu aniversário, quero agradecer por fazer parte da minha vida. Que a gente continue colecionando lembranças, realizando sonhos e encontrando motivos para sorrir juntos. Esta é a nossa história, e eu espero que ela tenha muitos outros capítulos.'
  ],
  fotos: Array.from({length: 20}, (_, i) => {
    const n = i + 1;
    const legendas = ['Um momento especial', 'Uma lembrança para guardar', 'Mais um capítulo da nossa história', 'Ao seu lado', 'E que venham muitos outros momentos'];
    return {
      arquivo: `fotos/foto${n}.jpg`,
      alternativas: [`fotos/foto${n}.jpeg`, `fotos/foto${n}.png`, `fotos/foto${n}.webp`, `foto${n}.jpeg`, `foto${n}.jpg`],
      legenda: legendas[i] || `Um pedacinho da nossa história · ${String(n).padStart(2,'0')}`
    };
  })
};
// Para aumentar o álbum, troque length: 20 pelo número desejado.
// Para personalizar uma legenda: window.SIMONE_CONFIG.fotos[0].legenda = 'Nossa primeira viagem';

// Configuracoes do .env (convertidas pelo ABRIR_SITE.bat).
(() => {
  const env = Object.create(null);
  for (const line of (window.SIMONE_ENV_TEXT || '').split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const i = line.indexOf('='); if (i < 1) continue;
    const key = line.slice(0,i).trim(); let value = line.slice(i+1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1,-1);
    env[key] = value;
  }
  const c = window.SIMONE_CONFIG;
  const count = Math.min(500, Math.max(1, parseInt(env.FOTOS_QUANTIDADE,10) || c.fotos.length));
  const normalize = x => x.replace(/\\/g, '/');
  c.fotos = Array.from({length:count}, (_,i) => {
    const n=i+1, old=c.fotos[i];
    const arquivo=normalize(env['FOTO_'+n] || `fotos/foto${n}.jpg`);
    const base=arquivo.replace(/\.[^./]+$/,'');
    const alternativas=[...['jpg','jpeg','png','webp','avif'].map(ext=>base+'.'+ext), ...(old && arquivo===old.arquivo ? old.alternativas : [])].filter(x=>x!==arquivo);
    return {arquivo, alternativas:[...new Set(alternativas)], legenda:env['LEGENDA_'+n] || old?.legenda || `Um pedacinho da nossa história · ${n}`};
  });
  c.capa=normalize(env.FOTO_CAPA || 'fotos/capa.jpg');
  c.carta=normalize(env.FOTO_CARTA || 'fotos/mensagem.jpg');
  c.musica=normalize(env.MUSICA_ARQUIVO || 'musica/saturno-bin.mp3');
  const volume=Number(env.MUSICA_VOLUME ?? .65);
  c.volume=Number.isFinite(volume)?Math.max(0,Math.min(1,volume)):.65;
  c.iniciarMusica=env.MUSICA_INICIAR !== 'false';
})();
