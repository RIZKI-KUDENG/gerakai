export type PathIkon = {
  className: string;
  d: string;
};

export const IKON_BAB: Record<string, PathIkon[]> = {
  'ai-itu-apa': [
    { className: 'w', d: 'M48 8 84 40 48 88Z' },
    { className: 't', d: 'M48 0V96M12 40Q48 22 84 40M48 8 12 40 48 88' },
  ],
  'cara-menyuruh-ai': [
    { className: 't', d: 'M48 0V96' },
    { className: 'w', d: 'M24 18 68 10 78 70 34 78Z' },
    { className: 'p', d: 'M36 31 62 26M38 44 64 39M40 57 54 54' },
  ],
  'workflow-dasar': [
    { className: 't', d: 'M48 0V14M48 82V96' },
    { className: 'putaran', d: 'M74.300 40.400A28 28 0 1 1 45.600 22.100' },
    { className: 'w', d: 'M45 6 68 21 47 38Z' },
  ],
  'edit-video': [
    { className: 't', d: 'M48 0V96' },
    { className: 'w', d: 'M48 2 76 24 48 54 20 24Z' },
    { className: 'k', d: 'M42 16 58 25.500 42 35Z' },
    { className: 'w', d: 'M26 60H70V92H26Z' },
    { className: 'm', d: 'M35 64H61V74H35ZM35 78H61V88H35Z' },
    { className: 'lubang', d: 'M30.500 62V92M65.500 62V92' },
  ],
  'web-sederhana': [
    { className: 't', d: 'M48 0V96' },
    { className: 'w', d: 'M12 14 88 22 82 78 6 70Z' },
    { className: 'k', d: 'M12 29 81 36 77 71 9 64Z' },
    { className: 'm', d: 'M18 36 42 38 40 60 16 58Z' },
    { className: 't', d: 'M51 43 71 45M50 53 62 54' },
  ],
  'hubungkan-aplikasi': [
    { className: 't', d: 'M48 0V96' },
    { className: 'w', d: 'M48 2 74 22 48 48 22 22Z' },
    { className: 'p', d: 'M48 2V48M22 22Q48 12 74 22' },
    { className: 'w', d: 'M16 58H80V84H36L24 95V84H16Z' },
    { className: 'p', d: 'M28 67H66M28 75H50' },
  ],
  'kalau-ai-salah': [
    { className: 't', d: 'M48 0C54 12 40 18 46 32M46 32 40 40M46 32 48 42' },
    { className: 'w', d: 'M84 36 86 72 42 88 50 50Z' },
    { className: 'p', d: 'M84 36 42 88M50 50Q74 52 86 72' },
    { className: 't', d: 'M42 88C30 92 30 76 20 82S14 94 6 88' },
  ],
  'model-llm': [
    { className: 't', d: 'M48 0V96' },
    { className: 'm', d: 'M36 18 44 8H52L60 18V40H36Z' },
    { className: 'w', d: 'M26 58 40 44H56L70 58V92H26Z' },
    { className: 'k', d: 'M45 15a3 3 0 1 0 6 0a3 3 0 1 0-6 0M44 54a4 4 0 1 0 8 0a4 4 0 1 0-8 0' },
    { className: 'p', d: 'M43 66V83H55' },
  ],
  token: [
    { className: 't', d: 'M48 0V96' },
    { className: 'w', d: 'M26 6 72 10 70 40 24 36Z' },
    { className: 'm', d: 'M34 42 64 45 62 59 32 56Z' },
    { className: 'w', d: 'M24 62 74 66 72 90 22 86Z' },
    { className: 'p', d: 'M36 20 60 22M34 28 52 30M34 74 62 77' },
  ],
  konteks: [
    { className: 't', d: 'M48 0V96' },
    { className: 'w', d: 'M10 10H86V86H10Z' },
    { className: 'k', d: 'M19 19H77V46H19ZM19 53H77V77H19Z' },
    { className: 'm', d: 'M24 50H45V72H24ZM51 50H72V72H51Z' },
    { className: 't', d: 'M48 0V10M48 86V96M19 49.500H77' },
  ],
  embedding: [
    { className: 't', d: 'M48 0V96' },
    { className: 'k', d: 'M8 12H88V84H8Z' },
    { className: 't', d: 'M8 12H88V84H8ZM20 66 48 48' },
    { className: 'w', d: 'M39 48a9 9 0 1 0 18 0a9 9 0 1 0-18 0M54 34a8 8 0 1 0 16 0a8 8 0 1 0-16 0M64 52a8 8 0 1 0 16 0a8 8 0 1 0-16 0' },
    { className: 'm', d: 'M14 68a8 8 0 1 0 16 0a8 8 0 1 0-16 0' },
  ],
  rag: [
    { className: 't', d: 'M48 0V96' },
    { className: 'm', d: 'M12 10H56V70H12Z' },
    { className: 'p', d: 'M20 22H48M20 32H40M20 58H48' },
    { className: 'w', d: 'M34 38H86V86H34Z' },
    { className: 'p', d: 'M44 52H76M44 63H64' },
    { className: 't', d: 'M48 86V96' },
  ],
  'tool-mcp': [
    { className: 't', d: 'M48 0V96' },
    { className: 'm', d: 'M28 2H68V30H28Z' },
    { className: 'p', d: 'M38 9V20M48 9V20M58 9V20' },
    { className: 'w', d: 'M36 26H60L72 41 60 56H36L24 41Z' },
    { className: 'w', d: 'M42 54H54V74L62 80V91H34V80L42 74Z' },
  ],
  'instruksi-skill-memori': [
    { className: 't', d: 'M48 0V96' },
    { className: 'w', d: 'M10 8H86V56H10Z' },
    { className: 'p', d: 'M22 24H74M22 40H56' },
    { className: 'm', d: 'M42 56H54V82H70V90H26V82H42Z' },
  ],
  'banyak-agent': [
    { className: 't', d: 'M48 0V96M20 52V38H76V52' },
    { className: 'w', d: 'M28 6H68V34H28Z' },
    { className: 'p', d: 'M37 16H59M37 25H50' },
    { className: 'm', d: 'M8 52H32V80H8ZM64 52H88V80H64Z' },
    { className: 'w', d: 'M36 52H60V80H36Z' },
  ],
  'loop-pengaman': [
    { className: 't', d: 'M48 0V96' },
    { className: 'm', d: 'M14 12H82V66H14Z' },
    { className: 'w', d: 'M22 20H74V58H22ZM10 70H86V86H10Z' },
    { className: 'p', d: 'M58 32H36A7 7 0 0 0 36 46H60A7 7 0 0 0 60 37M52 26 60 32 52 38' },
    { className: 'p', d: 'M24 78H36M42 78H54M60 78H72' },
  ],
  'praktik-rag': [
    { className: 't', d: 'M48 0V96' },
    { className: 'w', d: 'M16 14H80V82H16Z' },
    { className: 'p', d: 'M28 30H68M28 44H62M28 58H50' },
    { className: 'm', d: 'M56 56H82V86H56Z' },
    { className: 'p', d: 'M64 66H74M64 74H70' },
  ],
};
