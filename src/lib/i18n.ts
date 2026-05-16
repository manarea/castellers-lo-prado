import { FX, type FxConfig, type CampanyaId } from './data';

export type Lang = 'ca' | 'es';

export interface Strings {
  htmlLang: string;
  locale: string;
  fx: FxConfig;
  nav: {
    historia: string;
    viaje: string;
    trans: string;
    contacto: string;
    cta: string;
  };
  brandSub: string;
  hero: {
    eyebrow: string;
    h1a: string;
    h1b: string;
    h1c: string;
    sub: [string, string, string, string, string];
    recaptat: string;
    meta: string;
    avenc: string;
    btnAport: string;
    btnTrans: string;
  };
  flight: {
    origenSub: string;
    destiSub: string;
    kmLeft: (p: string | number, km: number) => string;
    recaptat: string;
    meta: string;
    falta: string;
  };
  marquee: string[];
  trans: {
    eyebrow: string;
    h2a: string;
    h2b: string;
    sub: string;
    donutLabel: string;
    percentMeta: (p: string | number) => string;
    falta: string;
    mov: {
      h: string;
      up: string;
      expense: string;
    };
  };
  camp: Record<CampanyaId, string>;
  movs: Array<{ d: string; t: number; label: string | null; em: string }>;
  hist: {
    eyebrow: string;
    h2a: string;
    h2b: string;
    sub: [string, string, string];
    facts: { a: string; b: string; c: string };
    timeline: Array<{ any: string; text: string }>;
  };
  viaje: {
    eyebrow: string;
    h2a: string;
    h2b: string;
    h2c: string;
    h2d: string;
    h2e: string;
    h2f: string;
    photoLabel: string;
    photoSub: string;
    cards: Array<{
      t: string;
      p?: string[];
      list?: Array<[string, string]>;
    }>;
  };
  contact: {
    eyebrow: string;
    h2a: string;
    h2b: string;
    bankK: string;
    bankRows: Array<[string, string]>;
    copy: string;
    copied: string;
    other: Array<[string, string]>;
    formH: string;
    formSub: string;
    fName: string;
    fNamePh: string;
    fMail: string;
    fMailPh: string;
    fMotiu: string;
    fMissa: string;
    fMissaPh: string;
    fOpts: string[];
    send: string;
  };
  foot: { addr: string; a: string; b: string };
}

export const STRINGS: Record<Lang, Strings> = {
  ca: {
    htmlLang: 'ca',
    locale: 'ca-ES',
    fx: FX.ca,
    nav: {
      historia: 'Història',
      viaje: 'El viatge',
      trans: 'Transparència',
      contacto: 'Contacte',
      cta: 'Vull col·laborar →',
    },
    brandSub: 'Colla castellera · Santiago de Chile',
    hero: {
      eyebrow: 'CAMPANYA EN CURS · maig–desembre 2026',
      h1a: "D'un extrem del món",
      h1b: "a l'altre",
      h1c: ', fent pinya.',
      sub: [
        'La colla de ',
        'Lo Prado',
        ' viatja a ',
        'Tarragona',
        " per aixecar castells al bressol de la tradició. Cada peso recaptat ens acosta a l'altre costat de l'oceà.",
      ],
      recaptat: 'Recaptat',
      meta: 'Meta',
      avenc: 'Avenç',
      btnAport: 'Fer una aportació',
      btnTrans: 'Veure transparència ↓',
    },
    flight: {
      origenSub: '33°27′S · LO PRADO',
      destiSub: '41°07′N · CATALUNYA',
      kmLeft: (p, km) => `${p}% · ${km.toLocaleString('ca-ES')} km`,
      recaptat: 'Recaptat',
      meta: 'Meta',
      falta: 'Falta',
    },
    marquee: ['Pinya', 'Folre', 'Manilles', 'Enxaneta', 'Aleta', 'Tres de set', 'Quatre de vuit', 'Pilar de cinc'],
    trans: {
      eyebrow: 'Transparència total',
      h2a: "D'on ve cada peso",
      h2b: 'i cap on va.',
      sub: "Aquesta és la repartició actual entre les diferents campanyes que sostenen el viatge. Cada porció és una part de la meta total — no s'amaga res, no s'arrodoneix.",
      donutLabel: 'RECAPTAT',
      percentMeta: (p) => `${p}% de la meta`,
      falta: 'Falta per recaptar',
      mov: { h: 'Darrers moviments', up: 'Actualitzat 14 maig 2026', expense: 'Despesa' },
    },
    camp: {
      rifa: 'Rifa solidària',
      sopar: 'Sopar benèfic',
      samar: 'Venda de samarretes',
      aports: 'Aports individuals',
      empreses: 'Empreses col·laboradores',
    },
    movs: [
      { d: '14/05', t: 120000, label: 'Empresa col·laboradora', em: 'Forn Catalunya' },
      { d: '12/05', t: 50000, label: 'Aportació individual', em: 'Anònim' },
      { d: '10/05', t: 380000, label: 'Sopar benèfic', em: 'Casal Català, recaptació nit' },
      { d: '05/05', t: 28000, label: 'Venda samarretes', em: '5 unitats' },
      { d: '02/05', t: -42000, label: null, em: 'Material per a la rifa' },
      { d: '28/04', t: 220000, label: 'Rifa solidària', em: '17 talonaris' },
    ],
    hist: {
      eyebrow: 'La nostra història',
      h2a: 'Tres pisos',
      h2b: "d'una mateixa pinya.",
      sub: [
        "Els Castellers de Lo Prado neixen a la cantonada de l'Avinguda Las Torres amb el barri vell. Som una colla petita, mixta, sense pagament, on ",
        'el primer pis sempre és la gent del barri',
        '.',
      ],
      facts: { a: 'Castellers', b: 'Anys actius', c: 'Castell + alt' },
      timeline: [
        { any: '2007', text: 'Fundació com a part del PEC de Lo Prado.' },
        { any: '2008', text: 'Visita dels Castellers de Vilafranca; primeres torres de 7 pisos a Xile.' },
        { any: '2010', text: 'Mencionats al document UNESCO de Patrimoni Immaterial.' },
        { any: '2016', text: 'Diada històrica de set pisos: 3d7, 4d7, 2d6 i 2 pilars de 5.' },
        { any: '2026', text: 'Participació a la Diada de Colles Internacionals, concurs de Tarragona.' },
      ],
    },
    viaje: {
      eyebrow: 'El motiu del viatge',
      h2a: 'Tarragona',
      h2b: 'no és',
      h2c: ' només un destí.',
      h2d: 'És ',
      h2e: 'tornar a casa',
      h2f: ' per primera vegada.',
      photoLabel: 'FOTO COLLA',
      photoSub: 'substitueix per imatge real (4:5 · ≥1200px)',
      cards: [
        {
          t: 'Concurs de Castells',
          p: [
            'Volem participar al ',
            'Concurs de Castells de Tarragona',
            ", la trobada més gran de colles castelleres del món. Per a una colla xilena, és una oportunitat única d'aprendre i compartir.",
          ],
        },
        {
          t: 'Intercanvi cultural',
          p: [
            'Durant 12 dies farem assajos conjunts amb colles germanes, visitarem escoles i obrirem un taller públic perquè altres xilens descobreixin aquesta tradició catalana.',
          ],
        },
        {
          t: 'Qui viatja',
          p: [
            '',
            '34 castellers i castelleres',
            ' de Lo Prado — la majoria veïnes del barri, joves entre 14 i 28 anys. Per a la majoria, és el primer viatge en avió.',
          ],
        },
        {
          t: "En què s'utilitza cada peso",
          list: [
            ['Passatges aeris (34 persones)', '62%'],
            ['Allotjament i àpats', '22%'],
            ['Trasllats interns Barcelona–Tarragona', '7%'],
            ['Material: faixes, camises, cascos', '6%'],
            ['Imprevistos i fons de retorn', '3%'],
          ],
        },
      ],
    },
    contact: {
      eyebrow: 'Contacte i aportacions',
      h2a: "Si vols formar part d'aquesta pinya,",
      h2b: 'aquí estem.',
      bankK: 'Transferència bancària (en pesos xilens)',
      bankRows: [
        ['Titular', 'Castellers de Lo Prado'],
        ['RUT', '76.123.456-7'],
        ['Banc', 'Banco Estado'],
        ['Compte corrent', '1234567890'],
        ['Correu', 'tesoreria@castellerslp.cl'],
      ],
      copy: 'Copiar dades bancàries',
      copied: '✓ Copiat al porta-retalls',
      other: [
        ['App de donacions', 'yodono.cl/lopradocastellers'],
        ['Empreses col·laboradores', "Escriu-nos per a un acord d'auspici"],
      ],
      formH: 'Escriu-nos',
      formSub: 'Per col·laboracions, premsa o assistir a un assaig obert.',
      fName: 'Nom',
      fNamePh: 'El teu nom',
      fMail: 'Correu',
      fMailPh: 'tu@correu.cl',
      fMotiu: 'Motiu',
      fMissa: 'Missatge',
      fMissaPh: "Explica'ns…",
      fOpts: [
        'Vull fer una aportació',
        'Sóc empresa, vull auspiciar',
        'Vull anar a un assaig obert',
        'Premsa / mitjans',
        'Altres',
      ],
      send: 'Enviar missatge',
    },
    foot: {
      addr: 'Av. Las Torres 4321 · Lo Prado · Santiago',
      a: '© 2026 · Colla castellera de Lo Prado',
      b: 'Aixecat amb pinya, folre i molta paciència.',
    },
  },
  es: {
    htmlLang: 'es',
    locale: 'es-CL',
    fx: FX.es,
    nav: {
      historia: 'Historia',
      viaje: 'El viaje',
      trans: 'Transparencia',
      contacto: 'Contacto',
      cta: 'Quiero colaborar →',
    },
    brandSub: 'Colla castellera · Santiago de Chile',
    hero: {
      eyebrow: 'CAMPAÑA EN CURSO · mayo–diciembre 2026',
      h1a: 'De un extremo del mundo',
      h1b: 'al otro',
      h1c: ', haciendo pinya.',
      sub: [
        'La colla de ',
        'Lo Prado',
        ' viaja a ',
        'Tarragona',
        ' para levantar castillos humanos en la cuna de la tradición. Cada peso recaudado nos acerca al otro lado del océano.',
      ],
      recaptat: 'Recaudado',
      meta: 'Meta',
      avenc: 'Avance',
      btnAport: 'Hacer un aporte',
      btnTrans: 'Ver transparencia ↓',
    },
    flight: {
      origenSub: '33°27′S · LO PRADO',
      destiSub: '41°07′N · CATALUNYA',
      kmLeft: (p, km) => `${p}% · ${km.toLocaleString('es-CL')} km`,
      recaptat: 'Recaudado',
      meta: 'Meta',
      falta: 'Falta',
    },
    marquee: ['Pinya', 'Folre', 'Manilles', 'Enxaneta', 'Aleta', 'Tres de set', 'Quatre de vuit', 'Pilar de cinc'],
    trans: {
      eyebrow: 'Transparencia total',
      h2a: 'De dónde viene cada peso',
      h2b: 'y a dónde va.',
      sub: 'Esta es la repartición actual entre las distintas campañas que sostienen el viaje. Cada porción es una parte de la meta total — no se esconde nada, no se redondea.',
      donutLabel: 'RECAUDADO',
      percentMeta: (p) => `${p}% de la meta`,
      falta: 'Falta por recaudar',
      mov: { h: 'Últimos movimientos', up: 'Actualizado 14 mayo 2026', expense: 'Gasto' },
    },
    camp: {
      rifa: 'Rifa solidaria',
      sopar: 'Cena benéfica',
      samar: 'Venta de poleras',
      aports: 'Aportes individuales',
      empreses: 'Empresas colaboradoras',
    },
    movs: [
      { d: '14/05', t: 120000, label: 'Empresa colaboradora', em: 'Forn Catalunya' },
      { d: '12/05', t: 50000, label: 'Aporte individual', em: 'Anónimo' },
      { d: '10/05', t: 380000, label: 'Cena benéfica', em: 'Casal Català, recaudación noche' },
      { d: '05/05', t: 28000, label: 'Venta poleras', em: '5 unidades' },
      { d: '02/05', t: -42000, label: null, em: 'Material para la rifa' },
      { d: '28/04', t: 220000, label: 'Rifa solidaria', em: '17 talonarios' },
    ],
    hist: {
      eyebrow: 'Nuestra historia',
      h2a: 'Tres pisos',
      h2b: 'de una misma pinya.',
      sub: [
        'Los Castellers de Lo Prado nacen en la esquina de Avenida Las Torres con el barrio antiguo. Somos una colla pequeña, mixta, sin remuneración, donde ',
        'el primer piso siempre es la gente del barrio',
        '.',
      ],
      facts: { a: 'Castellers', b: 'Años activos', c: 'Castell + alto' },
      timeline: [
        { any: '2007', text: 'Fundación como parte del PEC de Lo Prado.' },
        { any: '2008', text: 'Visita de los Castellers de Vilafranca; primeras torres de 7 pisos en Chile.' },
        { any: '2010', text: 'Mencionados en el documento UNESCO de Patrimonio Inmaterial.' },
        { any: '2016', text: 'Diada histórica de siete pisos: 3d7, 4d7, 2d6 y 2 pilares de 5.' },
        { any: '2026', text: 'Participación en la Diada de Colles Internacionals, concurso de Tarragona.' },
      ],
    },
    viaje: {
      eyebrow: 'El motivo del viaje',
      h2a: 'Tarragona',
      h2b: 'no es',
      h2c: ' solo un destino.',
      h2d: 'Es ',
      h2e: 'volver a casa',
      h2f: ' por primera vez.',
      photoLabel: 'FOTO COLLA',
      photoSub: 'reemplazar por imagen real (4:5 · ≥1200px)',
      cards: [
        {
          t: 'Concurs de Castells',
          p: [
            'Queremos participar en el ',
            'Concurs de Castells de Tarragona',
            ', el encuentro más grande de colles castelleres del mundo. Para una colla chilena, es una oportunidad única de aprender y compartir.',
          ],
        },
        {
          t: 'Intercambio cultural',
          p: [
            'Durante 12 días haremos ensayos conjuntos con colles hermanas, visitaremos escuelas y abriremos un taller público para que otros chilenos conozcan esta tradición catalana.',
          ],
        },
        {
          t: 'Quiénes viajan',
          p: [
            '',
            '34 castellers y castelleras',
            ' de Lo Prado — la mayoría vecinas del barrio, jóvenes entre 14 y 28 años. Para casi todos, es el primer viaje en avión.',
          ],
        },
        {
          t: 'En qué se usa cada peso',
          list: [
            ['Pasajes aéreos (34 personas)', '62%'],
            ['Alojamiento y comidas', '22%'],
            ['Traslados internos Barcelona–Tarragona', '7%'],
            ['Material: faixes, camisas, cascos', '6%'],
            ['Imprevistos y fondo de retorno', '3%'],
          ],
        },
      ],
    },
    contact: {
      eyebrow: 'Contacto y aportes',
      h2a: 'Si quieres formar parte de esta pinya,',
      h2b: 'aquí estamos.',
      bankK: 'Transferencia bancaria (CLP)',
      bankRows: [
        ['Titular', 'Castellers de Lo Prado'],
        ['RUT', '76.123.456-7'],
        ['Banco', 'Banco Estado'],
        ['Cuenta corriente', '1234567890'],
        ['Correo', 'tesoreria@castellerslp.cl'],
      ],
      copy: 'Copiar datos bancarios',
      copied: '✓ Copiado al portapapeles',
      other: [
        ['App de donaciones', 'yodono.cl/lopradocastellers'],
        ['Empresas colaboradoras', 'Escríbenos para un acuerdo de auspicio'],
      ],
      formH: 'Escríbenos',
      formSub: 'Para colaboraciones, prensa o asistir a un ensayo abierto.',
      fName: 'Nombre',
      fNamePh: 'Tu nombre',
      fMail: 'Correo',
      fMailPh: 'tu@correo.cl',
      fMotiu: 'Motivo',
      fMissa: 'Mensaje',
      fMissaPh: 'Cuéntanos…',
      fOpts: [
        'Quiero hacer un aporte',
        'Soy empresa, quiero auspiciar',
        'Quiero ir a un ensayo abierto',
        'Prensa / medios',
        'Otro',
      ],
      send: 'Enviar mensaje',
    },
    foot: {
      addr: 'Av. Las Torres 4321 · Lo Prado · Santiago',
      a: '© 2026 · Colla castellera de Lo Prado',
      b: 'Levantado con pinya, folre y mucha paciencia.',
    },
  },
};
