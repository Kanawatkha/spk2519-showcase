export type CategoryId = 'events-50th' | 'media-knp' | 'attendance' | 'student-life';

export type FileKind = 'html' | 'js' | 'gas' | 'css' | 'text' | 'image' | 'other';

export type TrackedFile = {
  path: string;
  kind: FileKind;
  sizeBytes: number;
  serveUrl: string;
};

export type EntryPoint = {
  labelTh: string;
  path: string;
  serveUrl: string;
};

export type RepoCatalogItem = {
  id: string;
  githubUrl: string;
  category: CategoryId;
  sortOrder: number;
  titleTh: string;
  summaryTh: string;
  isEmpty: boolean;
  commitCount: number;
  lastUpdated: string | null;
  techStack: string[];
  demoPatched: boolean;
  simulatedCamera: boolean;
  demoNotesTh: string | null;
  entries: EntryPoint[];
  files: TrackedFile[];
};

export type CategoryMeta = {
  id: CategoryId;
  labelTh: string;
  labelMono: string;
};

export type CatalogFile = {
  generatedAt: string;
  githubOwner: 'spk2519-debug';
  schoolNameTh: 'โรงเรียนส้มป่อยพิทยาคม';
  schoolLocationTh: 'อำเภอราษีไศล จังหวัดศรีสะเกษ';
  authorNameTh: 'ครูณัฐพล บัวพันธ์';
  totalRepos: number;
  runnableRepos: number;
  totalCommits: number;
  categories: CategoryMeta[];
  repos: RepoCatalogItem[];
};

export type SourceApiResponse =
  | {
      kind: 'text';
      repoId: string;
      file: string;
      sizeBytes: number;
      lineCount: number;
      content: string;
    }
  | {
      kind: 'image';
      repoId: string;
      file: string;
      sizeBytes: number;
      imageUrl: string;
    };
