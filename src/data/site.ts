export const site = {
  name: "Abi Aryan",
  url: "https://abiaryan.com",
  title: "Abi Aryan · AI Inference Engineer and Educator",
  description:
    "AI inference engineer and educator building at the intersection of compute, power, and cost. I make AI infrastructure cheaper to run and easier to learn.",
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
  { href: "/courses/", label: "Courses" },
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
    note: "I am working on bursts that spike power, hit thermal caps, and turn throughput into a facility problem. I am developing a digital twin, a plant-level inference engine.",
  },
  {
    title: "Memory and translation",
    note: "I am working on memory translation at datacenter scale, where page tables and CXL make translation overhead the tail.",
  },
  {
    title: "Accelerators",
    note: "I am working on one model of the workload shared by the chip, the cache, and the scheduler. I am designing the next set of accelerators and inference chips.",
  },
  {
    title: "Datacenter lifecycle",
    note: "I am working on planning, cost, and runtime power as one control loop instead of three separate systems.",
  },
  {
    title: "Production co-design",
    note: "I am working on production co-design at hyperscale: hardware and software held to the same tail, the same watts, and the same workload.",
  },
];
