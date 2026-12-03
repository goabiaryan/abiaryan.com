export const site = {
  name: "Abi Aryan",
  url: "https://abiaryan.com",
  title: "Abi Aryan · AI Infrastructure Engineer, Inference Systems",
  description:
    "Hi, I am Abi. I build inference systems for data centers, neoclouds, and hyperscalers. Founder of Joule. I teach on Maven.",
  doctorate: {
    title: "Doctoral research in datacenter hardware-software co-design",
    statement:
      "Doctoral research in datacenter hardware-software co-design. Power and thermals, memory, accelerators, and the serving stack designed as one system, under tail latency. Starting with power for bursty inference, aimed at production co-design at scale.",
  },
  joule:
    "Joule is an inference power economics engine that ties physical GPU energy to token throughput and SLO goodput.",
  analytics: "G-NC4SF5LGSH",
  email: "hi@abiaryan.com",
  learnEmail: "learn@abiaryan.com",
  links: {
    joule: "https://joule.lat/",
    openjoule: "https://openjoule.org/",
    linkedin: "https://www.linkedin.com/in/goabiaryan/",
    x: "https://twitter.com/GoAbiAryan",
    modelcraft: "https://modelcraft.substack.com/",
    podcast: "https://modelcraft.substack.com/podcast",
    github: "https://github.com/goabiaryan",
    youtube: "https://www.youtube.com/@goabiaryan",
    gpuengineering: "https://gpuengineering.com/",
    gpuengineeringRepo: "https://github.com/goabiaryan/awesome-gpu-engineering",
    maven: "https://maven.com/goabiaryan/inferencing",
    mavenIntro: "https://maven.com/goabiaryan/inferencing-intro",
    mavenProfile: "https://maven.com/goabiaryan",
    academy: "https://theacademysf.com/faculty-hiring-partners",
    academyNote: "https://a16z.com/announcement/incubating-horowitz-andreessen-academy/",
    llmops: "https://www.oreilly.com/library/view/llmops/9781098154196/",
    llmopsWhat: "https://www.oreilly.com/library/view/what-is-llmops/9781098154301/",
    causalReflection: "https://arxiv.org/abs/2508.04495",
    abideGym: "https://arxiv.org/abs/2509.21234",
    reflectiveAgents: "https://openreview.net/forum?id=lE2UP2pZ1g",
    aid: "https://arxiv.org/abs/2610.04801",
    costlyDilemma: "https://arxiv.org/abs/2308.08061",
    arena: "https://ojs.aaai.org/index.php/AAAI/article/view/6216",
    fragility: "https://github.com/goabiaryan/ai-infra-fragility",
    nexusWorkshop: "https://github.com/goabiaryan/nexus-workshop-code",
    pearl: "http://bayes.cs.ucla.edu/jp_home.html",
    topmate: "https://topmate.io/goabiaryan",
    mentorship: "https://topmate.io/goabiaryan/294674",
    abide: "https://abideai.com/",
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/writing/", label: "Writing" },
  { href: "/books/", label: "Books" },
  { href: "/teaching/", label: "Teaching" },
  { href: "/advisory/", label: "Advisory" },
  { href: "/code/", label: "Code" },
  { href: "/speaking/", label: "Speaking" },
  { href: "/conferences/", label: "Conferences", icon: "eye" },
];

export const stack = [
  { layer: "Model & Framework", tools: ["Transformers", "GGUF", "Hugging Face", "PyTorch", "Accelerate"] },
  { layer: "Compiler & Kernel", tools: ["LLVM", "Triton", "TorchDynamo", "TorchInductor", "CUDA Graphs", "PTX", "SASS", "FlashAttention", "CUTLASS"] },
  { layer: "Memory & Storage", tools: ["HBM", "DDR", "PagedAttention", "Mooncake", "LMCache", "KV cache", "Lustre", "NVMe"] },
  { layer: "GPU & Communication", tools: ["CUDA", "MIG", "DRA", "HAMi", "DCGM", "DGCM", "NCCL", "MPI", "NIXL", "NVLink/NVSwitch", "UCX", "GPUDirect RDMA"] },
  { layer: "Networking", tools: ["InfiniBand", "UFM", "RDMA/RoCE", "Ethernet", "CXL", "PCIe"] },
  { layer: "Serving", tools: ["vLLM", "SGLang", "TensorRT-LLM", "KServe", "llm-d", "llama.cpp", "OpenJoule", "RelayServe", "LiteLLM", "Portkey", "OpenRouter"] },
  { layer: "Scheduling & Orchestration", tools: ["Kubernetes", "EKS", "GKE", "Ray", "KubeRay", "Volcano", "Slurm", "Flux", "Kueue", "dstack", "Karpenter", "KEDA", "HPA", "Gateway API", "Enroot", "xCAT"] },
  { layer: "Automation", tools: ["Terraform", "Ansible"] },
  { layer: "Observability & Performance", tools: ["Prometheus", "Grafana", "Jaeger", "Locust", "Nsight Systems", "Nsight Compute", "Perf", "HPCG"] },
  { layer: "Facility & Hardware Management", tools: ["DCIM platforms", "BMS/BAS", "Modbus", "BACnet", "SNMP", "OPC UA", "Redfish", "IPMI", "BMC"] },
  { layer: "$ / Token", tools: ["Lambda Cloud", "Modal"] },
];

export const research: { title: string; note: string }[] = [
  {
    title: "Power and thermals",
    note: "LLM bursts spike power and hit thermal caps, and throughput becomes a facility problem. This is the lane I am in.",
  },
  {
    title: "Memory and translation",
    note: "Page tables and CXL still are not production-ready at datacenter scale. Translation overhead becomes the tail.",
  },
  {
    title: "Accelerators",
    note: "The chip, the cache, and the scheduler have to share one model of the workload.",
  },
  {
    title: "Datacenter lifecycle",
    note: "Planning, TCO, and runtime power are still separate systems. The next datacenter treats site power as a control loop.",
  },
  {
    title: "Production co-design",
    note: "Hardware and software shipped against the same tail, the same watts, and the same workload, at hyperscale.",
  },
];
