// Open Source: software, then datasets. From the CV.
// GitHub stars (repo) and Hugging Face likes (hf) are fetched at build time.
// `mark` is a logo in src/assets/logos/. Set selected: false to list an entry under All only;
// the Selected / All switch appears once at least one entry is unselected.

export type Project = {
  name: string;
  repo?: string; // GitHub owner/name
  hf?: string; // Hugging Face dataset id
  mark?: string;
  links: { label: string; url: string }[];
  selected?: boolean;
  placeholder?: boolean;
};

const gh = (repo: string) => ({ label: 'GitHub', url: `https://github.com/${repo}` });
const hf = (id: string) => ({ label: 'Hugging Face', url: `https://huggingface.co/datasets/${id}` });

export const SOFTWARE: Project[] = [
  {
    name: 'DSPy',
    repo: 'stanfordnlp/dspy',
    mark: 'dspy-mark.png',
    links: [gh('stanfordnlp/dspy'), { label: 'Website', url: 'https://dspy.ai' }, { label: 'Paper', url: 'https://aclanthology.org/2024.emnlp-main.525/' }],
  },
  {
    name: 'Marin',
    repo: 'marin-community/marin',
    mark: 'marin-mark.png',
    links: [gh('marin-community/marin'), { label: 'Website', url: 'https://marin.community' }, { label: 'Paper', url: 'https://arxiv.org/abs/2612.02061' }],
  },
  {
    name: 'SynthesizeMe!',
    repo: 'SALT-NLP/SynthesizeMe',
    mark: 'synthesizeme-mark.png',
    links: [gh('SALT-NLP/SynthesizeMe'), { label: 'Paper', url: 'https://aclanthology.org/2025.acl-long.397/' }],
  },
  {
    name: 'AutoMetrics',
    repo: 'SALT-NLP/AutoMetrics',
    selected: false,
    links: [gh('SALT-NLP/AutoMetrics'), { label: 'Paper', url: 'https://arxiv.org/abs/2512.17267' }],
  },
  {
    name: 'AudioJudge',
    repo: 'Woodygan/AudioJudge',
    selected: false,
    links: [gh('Woodygan/AudioJudge'), { label: 'PyPI', url: 'https://pypi.org/project/audiojudge/' }, { label: 'Paper', url: 'https://arxiv.org/abs/2507.12705' }],
  },
  {
    name: 'Talk Arena',
    repo: 'SALT-NLP/talk-arena',
    selected: false,
    links: [gh('SALT-NLP/talk-arena'), { label: 'Website', url: 'https://talkarena.org' }, { label: 'Paper', url: 'https://aclanthology.org/2025.acl-long.428/' }],
  },
];

export const DATASETS: Project[] = [
  {
    name: 'Atlantic-CC',
    repo: 'marin-community/atlantic-cc',
    hf: 'commoncrawl/atlantic-cc-v1.0',
    mark: 'atlantic-cc-mark.png',
    links: [gh('marin-community/atlantic-cc'), hf('commoncrawl/atlantic-cc-v1.0'), { label: 'Paper', url: 'https://arxiv.org/abs/2612.02061' }],
  },
  {
    name: 'EnronQA',
    hf: 'MichaelR207/enron_qa_0922',
    links: [hf('MichaelR207/enron_qa_0922'), { label: 'Paper', url: 'https://arxiv.org/abs/2505.00263' }],
  },
  {
    name: 'AskReddit Countries Dataset',
    repo: 'SALT-NLP/unintended-impacts-of-alignment',
    hf: 'SALT-NLP/AskRedditCountries',
    links: [
      gh('SALT-NLP/unintended-impacts-of-alignment'),
      hf('SALT-NLP/AskRedditCountries'),
      { label: 'Paper', url: 'https://aclanthology.org/2024.acl-long.853/' },
    ],
  },
  {
    name: 'MultiSim Benchmark',
    repo: 'XenonMolecule/MultiSim',
    hf: 'MichaelR207/MultiSim',
    links: [
      gh('XenonMolecule/MultiSim'),
      hf('MichaelR207/MultiSim'),
      { label: 'V2', url: 'https://huggingface.co/datasets/MichaelR207/MultiSimV2' },
      { label: 'Paper', url: 'https://aclanthology.org/2023.acl-long.269/' },
    ],
  },
  {
    name: 'ReadMe++',
    repo: 'tareknaous/readme',
    links: [gh('tareknaous/readme'), { label: 'Paper', url: 'https://aclanthology.org/2024.emnlp-main.682/' }],
  },
  {
    name: 'CAMeL Dataset',
    repo: 'tareknaous/camel',
    links: [gh('tareknaous/camel'), { label: 'Paper', url: 'https://aclanthology.org/2024.acl-long.862/' }],
  },
  {
    name: 'GlobalLies',
    repo: 'zohaib-khan5040/globallies',
    selected: false,
    links: [gh('zohaib-khan5040/globallies'), { label: 'Paper', url: 'https://aclanthology.org/2026.acl-long.695/' }],
  },
];
