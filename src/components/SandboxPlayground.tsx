import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, RotateCcw, Camera, Cpu, Layers, Bot, Sparkles, 
  Terminal, Sliders, CheckCircle2, Eye, Zap, ChevronRight, Activity
} from "lucide-react";

// Mock Face Profiles for AI Scanner
const FACE_PROFILES = [
  {
    id: "focus",
    name: "Arya (Age 10)",
    expression: "Deep Intellectual Focus",
    gesture: "Concentrated look & hand-on-chin",
    avatar: "🧑‍💻",
    confidence: 98.4,
    nodes: [1, 0.8, 0.95, 0.4, 0.12],
    features: ["Blink rate: Normal", "Gaze direction: On-Screen", "Mouth status: Closed"],
    detectedBox: { x: 30, y: 22, w: 40, h: 48 }
  },
  {
    id: "victory",
    name: "Rohan (Age 12)",
    expression: "Eureka/Victory Moment",
    gesture: "Thumbs Up signature sign",
    avatar: "🙋‍♂️",
    confidence: 99.1,
    nodes: [0.95, 0.92, 0.88, 0.99, 0.8],
    features: ["Smile factor: Peak (100%)", "Visual gesture: Thumbs Up", "Engagement: 10 APM"],
    detectedBox: { x: 26, y: 18, w: 48, h: 52 }
  },
  {
    id: "creative",
    name: "Meera (Age 9)",
    expression: "Creative Wonder",
    gesture: "Curious exploration",
    avatar: "👧",
    confidence: 96.7,
    nodes: [0.72, 0.85, 0.9, 0.65, 0.94],
    features: ["Eye tracking: Active", "Head tilt: 5° Right", "Interest Level: Critical Peak"],
    detectedBox: { x: 32, y: 20, w: 38, h: 46 }
  }
];

// Presets for the Rover Path Simulator
interface RoverBlock {
  id: string;
  label: string;
  action: string;
  color: string;
}

const ROVER_PRESETS = {
  simple: [
    { id: "b1", label: "rover.detect_path_clear()", action: "detect", color: "border-brand-purple text-brand-purple bg-brand-purple/5" },
    { id: "b2", label: "rover.drive_forward(2)", action: "forward", color: "border-brand-cyan text-brand-orange bg-brand-cyan/5" },
    { id: "b3", label: "rover.collect_space_crystals()", action: "collect", color: "border-[#8C6F3B] text-[#8C6F3B] bg-stone-100" }
  ],
  obstacle: [
    { id: "b1", label: "if (rover.obstacle_ahead())", action: "conditional", color: "border-brand-orange text-brand-orange bg-brand-orange/5" },
    { id: "b2", label: "   rover.turn_right_90()", action: "turn", color: "border-brand-purple text-stone-900 bg-brand-purple/10" },
    { id: "b3", label: "rover.drive_forward(2)", action: "forward", color: "border-brand-cyan text-brand-purple bg-brand-cyan/5" },
    { id: "b4", label: "rover.collect_space_crystals()", action: "collect", color: "border-brand-blue text-[#8C6F3B] bg-amber-500/5" }
  ],
  advanced: [
    { id: "b1", label: "while (rover.battery_level > 20%)", action: "loop", color: "border-brand-purple text-brand-orange bg-brand-purple/5" },
    { id: "b2", label: "   rover.scan_environment()", action: "scan", color: "border-brand-cyan text-stone-900 bg-brand-cyan/10" },
    { id: "b3", label: "   rover.navigate_to_beacon()", action: "navigate", color: "border-[#8C6F3B] text-[#8C6F3B] bg-stone-50" }
  ]
};

export default function SandboxPlayground() {
  const [activeTab, setActiveTab] = useState<"ai" | "rover">("ai");

  // Tab 1 (AI scanner) states
  const [selectedAIProfile, setSelectedAIProfile] = useState(FACE_PROFILES[0]);
  const [isAIScanning, setIsAIScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [detectedConfidence, setDetectedConfidence] = useState(0);
  const [neuralPulseIndex, setNeuralPulseIndex] = useState(-1);

  // Tab 2 (Rover) states
  const [selectedPreset, setSelectedPreset] = useState<"simple" | "obstacle" | "advanced">("simple");
  const [roverX, setRoverX] = useState(0); // 0 to 4
  const [roverY, setRoverY] = useState(4); // 0 to 4 starting from bottom-left
  const [roverAngle, setRoverAngle] = useState(0); // 0=right, 90=down, 180=left, 270=up
  const [roverCollectedCount, setRoverCollectedCount] = useState(0);
  const [isRoverRunning, setIsRoverRunning] = useState(false);
  const [roverStepIndex, setRoverStepIndex] = useState(-1);
  const [roverLogs, setRoverLogs] = useState<string[]>(["ROVER_OS: System Boot Success.", "Telemetry: Connected to Indian Space Sandbox."]);

  // Handle AI scanning simulation effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isAIScanning) {
      setScanProgress(0);
      setDetectedConfidence(0);
      interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval!);
            setIsAIScanning(false);
            setDetectedConfidence(selectedAIProfile.confidence);
            return 100;
          }
          return prev + 4;
        });
        setNeuralPulseIndex((idx) => (idx + 1) % 5);
      }, 80);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAIScanning, selectedAIProfile]);

  // Handle preset selection
  const changePreset = (presetKey: "simple" | "obstacle" | "advanced") => {
    setSelectedPreset(presetKey);
    resetRover();
    if (presetKey === "simple") {
      setRoverLogs([
        "Preset: Simple Progression loaded.",
        "Scenario: Secure lunar basin. Objective: Drive forward, detect crystals."
      ]);
    } else if (presetKey === "obstacle") {
      setRoverLogs([
        "Preset: Obstacle Avoidance loaded.",
        "Scenario: Volcanic Crater ahead. Objective: Logic branch pivot & recover."
      ]);
    } else {
      setRoverLogs([
        "Preset: Search & Rescue Beacon loaded.",
        "Scenario: Scan signal beacons, optimize battery loop efficiency."
      ]);
    }
  };

  // Reset Rover Simulation state
  const resetRover = () => {
    setRoverX(0);
    setRoverY(4);
    setRoverAngle(0);
    setRoverCollectedCount(0);
    setRoverStepIndex(-1);
    setIsRoverRunning(false);
  };

  // Run Rover simulation step by step
  const executeRoverScript = async () => {
    if (isRoverRunning) return;
    setIsRoverRunning(true);
    setRoverLogs((prev) => [...prev, "❯ Executing sequence: sandbox_compile.bin"]);
    
    const steps = ROVER_PRESETS[selectedPreset];
    for (let i = 0; i < steps.length; i++) {
      setRoverStepIndex(i);
      const step = steps[i];
      
      // Update logs & position based on active block action
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      if (step.action === "detect") {
        setRoverLogs((prev) => [...prev, `[STEP ${i+1}] SCAN: Laser range detector returns distance 2.4m. Clear!`]);
      } else if (step.action === "forward") {
        setRoverX((x) => Math.min(x + 2, 4));
        setRoverLogs((prev) => [...prev, `[STEP ${i+1}] DRIVE: Thrust vectors engaged. Rover advanced 2 coordinates.`]);
      } else if (step.action === "collect") {
        setRoverCollectedCount((c) => c + 1);
        setRoverLogs((prev) => [...prev, `[STEP ${i+1}] SPARKS: Magnetic arm deployed. Gold Space Crystal collected! ⭐`]);
      } else if (step.action === "conditional") {
        setRoverLogs((prev) => [...prev, `[STEP ${i+1}] CONDITIONAL_IF: Sensor detects Deep Crater at (1, 4)! Branching...`]);
      } else if (step.action === "turn") {
        setRoverAngle(90); // Turn down
        setRoverY(3); // move downwards slightly
        setRoverLogs((prev) => [...prev, `[STEP ${i+1}] GYRO_TURN: Executed 90° clockwise yaw maneuver. Path diverted.`]);
      } else if (step.action === "loop") {
        setRoverLogs((prev) => [...prev, `[STEP ${i+1}] WHILE_LOOP: Diagnostic loop checked. Battery = 82% telemetry positive.`]);
      } else if (step.action === "scan") {
        setRoverX(2);
        setRoverY(2);
        setRoverLogs((prev) => [...prev, `[STEP ${i+1}] LiDAR: Deep landscape mesh compiled. Beacon target localized.`]);
      } else if (step.action === "navigate") {
        setRoverX(4);
        setRoverY(4);
        setRoverCollectedCount((c) => c + 1);
        setRoverLogs((prev) => [...prev, `[STEP ${i+1}] TARGET_ACQUIRED: Navigation loop success. Crystal safely locked!`]);
      }
    }
    
    setRoverStepIndex(-1);
    setIsRoverRunning(false);
    setRoverLogs((prev) => [...prev, "🏆 Sequence Complete. Mission telemetry logged successfully!"]);
  };

  return (
    <section id="outcomes-sandbox" className="py-24 bg-[#FCFBF7] relative overflow-hidden border-t border-brand-purple/10">
      {/* Background elements */}
      <div className="absolute top-[10%] left-[-5%] w-[35vw] h-[35vw] bg-brand-cyan rounded-full blur-[160px] opacity-[0.06] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[35vw] h-[35vw] bg-brand-purple rounded-full blur-[140px] opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-brand-purple tracking-widest uppercase mb-3 font-extrabold px-3 py-1 bg-brand-purple/10 rounded-full border border-brand-purple/20">
            Interactive Experience
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2D2A26] tracking-tight mt-4">
            Kidrove Live Sandbox Simulator
          </h2>
          <p className="text-[#5C564F] mt-3 text-sm sm:text-base leading-relaxed">
            Don't just take our word for it. Try these simplified, interactive demonstrations co-designed by IIT robotics experts to see how we introduce complex machine intelligence concepts to kids through playable mechanics.
          </p>

          {/* Toggle Tab Headers */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => { setActiveTab("ai"); resetRover(); }}
              className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 border ${
                activeTab === "ai"
                  ? "bg-white border-brand-purple text-[#2D2A26] shadow-[0_10px_20px_rgba(197,155,39,0.06)]"
                  : "bg-[#F4F2EB] border-transparent text-[#5C564F] hover:bg-stone-100"
              }`}
            >
              <Camera className="w-4 h-4 text-brand-purple" />
              <span>AI Neural Vision</span>
            </button>
            <button
              onClick={() => { setActiveTab("rover"); resetRover(); }}
              className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 border ${
                activeTab === "rover"
                  ? "bg-white border-brand-purple text-[#2D2A26] shadow-[0_10px_20px_rgba(197,155,39,0.06)]"
                  : "bg-[#F4F2EB] border-transparent text-[#5C564F] hover:bg-stone-100"
              }`}
            >
              <Bot className="w-4 h-4 text-brand-purple" />
              <span>Robo-Rover Logic Blocks</span>
            </button>
          </div>
        </div>

        {/* Tab content wrapper card */}
        <div className="bg-white rounded-3xl border border-brand-purple/15 p-6 sm:p-8 lg:p-10 shadow-2xl relative">
          
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-orange via-brand-purple to-brand-cyan rounded-t-3xl" />
          
          <AnimatePresence mode="wait">
            
            {/* TAB 1: AI NEURAL VISION COGNITIVE SHIELD */}
            {activeTab === "ai" && (
              <motion.div
                key="ai-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
              >
                
                {/* Left Side Controls & Descriptions */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 bg-brand-cyan/15 border border-brand-cyan/30 text-[#8C6F3B] rounded-md inline-block mb-3">
                      Core Concept: Computer Vision
                    </span>
                    <h3 className="text-xl font-display font-extrabold text-[#2D2A26] tracking-tight leading-tight">
                      Face &amp; Gesture Target Tracker
                    </h3>
                    <p className="text-xs text-[#5C564F] mt-2.5 leading-relaxed">
                      In the first week, students write logic filters allowing cameras to classify facial features, calculate blink dynamics, and output confidence logs. Select a simulated student camera feed below to run the AI compiler.
                    </p>

                    {/* Selector Buttons */}
                    <div className="space-y-3 mt-6">
                      <p className="text-[10px] font-mono text-[#827A71] tracking-wider font-extrabold uppercase">CHOOSE CAMERA FEED:</p>
                      {FACE_PROFILES.map((profile) => (
                        <button
                          key={profile.id}
                          onClick={() => {
                            setSelectedAIProfile(profile);
                            setIsAIScanning(false);
                            setScanProgress(0);
                            setDetectedConfidence(0);
                            setNeuralPulseIndex(-1);
                          }}
                          className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                            selectedAIProfile.id === profile.id
                              ? "bg-stone-50 border-brand-purple ring-1 ring-brand-purple/20 shadow-sm"
                              : "bg-white border-brand-purple/10 hover:border-brand-purple/30 hover:bg-stone-50/50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl bg-[#FCFAF5] w-9 h-9 rounded-lg flex items-center justify-center border border-brand-purple/10">
                              {profile.avatar}
                            </span>
                            <div>
                              <p className="text-xs font-bold text-[#2D2A26] leading-none">{profile.name}</p>
                              <p className="text-[10px] text-[#8C6F3B] font-mono font-medium mt-1 uppercase tracking-wider">{profile.expression}</p>
                            </div>
                          </div>
                          <ChevronRight className={`w-4 h-4 transition-transform ${selectedAIProfile.id === profile.id ? "text-brand-purple translate-x-0.5" : "text-stone-300"}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Operational Action Button */}
                  <div className="mt-8 pt-6 border-t border-brand-purple/10">
                    <button
                      onClick={() => setIsAIScanning(true)}
                      disabled={isAIScanning}
                      className="w-full bg-gradient-to-r from-brand-purple to-brand-cyan text-stone-900 font-bold py-3 px-5 rounded-xl border border-[#C59B27]/25 shadow-md flex items-center justify-center gap-3 group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Zap className="w-4 h-4 text-brand-purple group-hover:scale-110 transition-transform" />
                      <span>{isAIScanning ? "Processing Tensors..." : "Compile & Run Recognition"}</span>
                    </button>
                    <p className="text-[10px] text-[#827A71] font-mono text-center mt-2">
                       * Runs sandbox convolutional framework inside browser
                    </p>
                  </div>

                </div>

                {/* Right Side Simulator Stage */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  
                  {/* Camera Screen Feed with bounding gold wireframe */}
                  <div className="bg-stone-900 rounded-3xl border border-brand-purple/15 aspect-[4/3] flex flex-col justify-between p-4 relative overflow-hidden text-white shadow-inner">
                    
                    {/* Retro Grid scanner Overlay of camera feed */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(255,0,0,0.06),_rgba(0,255,0,0.02),_rgba(0,0,255,0.06))] bg-[size:100%_4px,_6px_100%] pointer-events-none opacity-40" />

                    {/* Header bar indicators */}
                    <div className="flex justify-between items-center relative z-10 text-[10px] font-mono text-stone-300 font-bold tracking-widest uppercase">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                        <span>FEED_0A // ACTIVE</span>
                      </div>
                      <div className="flex items-center gap-1 text-brand-cyan">
                        <Activity className="w-3.5 h-3.5" />
                        <span>FPS: 60.00</span>
                      </div>
                    </div>

                    {/* Center Giant Avatar & Animated Scanner targets */}
                    <div className="flex items-center justify-center relative flex-grow my-4">
                      
                      {/* Avatar Illustration */}
                      <span className="text-8-xl select-none relative z-10 filter drop-shadow-[0_10px_20px_rgba(255,255,255,0.15)] animate-none">
                        {selectedAIProfile.avatar}
                      </span>

                      {/* Mock Interactive Bounding box */}
                      <div 
                        className="absolute border-2 border-brand-cyan/80 z-20 transition-all duration-300 rounded-lg flex flex-col justify-between"
                        style={{
                          left: `${selectedAIProfile.detectedBox.x}%`,
                          top: `${selectedAIProfile.detectedBox.y}%`,
                          width: `${selectedAIProfile.detectedBox.w}%`,
                          height: `${selectedAIProfile.detectedBox.h}%`
                        }}
                      >
                        {/* Box corner reticles */}
                        <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-brand-purple" />
                        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-brand-purple" />
                        <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-brand-purple" />
                        <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-brand-purple" />

                        {/* Top tag */}
                        <div className="bg-brand-purple text-[#2D2A26] text-[9px] font-mono font-bold px-1 py-0.5 rounded-sm self-start -mt-5 ml-1 select-none flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          <span>COGNITIVE_BOX</span>
                        </div>

                        {/* Bounding info overlay */}
                        <div className="text-[8px] font-mono text-brand-cyan p-1 bg-black/60 rounded-b-sm self-stretch flex justify-between select-none">
                          <span>W: {selectedAIProfile.detectedBox.w * 10}px</span>
                          <span>H: {selectedAIProfile.detectedBox.h * 10}px</span>
                        </div>

                        {/* Sweep green line scanning */}
                        {isAIScanning && (
                          <motion.div
                            animate={{ y: [0, 150, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="h-0.5 bg-gradient-to-r from-transparent via-brand-cyan to-transparent w-full absolute z-30 shadow-[0_0_10px_#E5C368]"
                          />
                        )}
                      </div>

                    </div>

                    {/* Bottom stats indicators inside camera screen */}
                    <div className="relative z-10 flex justify-between items-center text-[10px] font-mono text-[#D8D2C4] border-t border-white/5 pt-2">
                      <div className="flex gap-4">
                        <span>X: 231.02 px</span>
                        <span>Y: {isAIScanning ? (Math.random() * 100 + 400).toFixed(2) : "480.95"} px</span>
                      </div>
                      <div className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-md text-[8px] text-brand-cyan">
                        <span>MODEL: RESNET_50_KIDROVE</span>
                      </div>
                    </div>

                  </div>

                  {/* Neural Net Layer X-Ray Connections & Confidence Dials */}
                  <div className="bg-stone-50 border border-brand-purple/15 rounded-3xl p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex gap-2 items-center mb-4 pb-2 border-b border-brand-purple/10">
                        <Layers className="w-4 h-4 text-brand-purple" />
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2D2A26]">Neural Net Deep X-Ray</span>
                      </div>

                      {/* Interactive Layers Display list */}
                      <div className="space-y-3.5">
                        <div className="flex justify-between text-[11px] font-mono">
                          <span className="text-stone-500 font-bold">Input Nodes (contours)</span>
                          <span className="text-brand-orange font-bold font-sans">Active</span>
                        </div>

                        {/* Fake Neurons Layer Graphic */}
                        <div className="grid grid-cols-5 gap-2 justify-items-center bg-[#FAF6EE] p-3 rounded-2xl border border-brand-purple/10 relative">
                          {selectedAIProfile.nodes.map((val, idx) => (
                            <div key={idx} className="flex flex-col items-center">
                              <motion.div
                                animate={
                                  idx === neuralPulseIndex || isAIScanning
                                    ? { scale: [1, 1.25, 1], backgroundColor: ["#C59B27", "#E5C368", "#C59B27"] }
                                    : {}
                                }
                                transition={{ duration: 0.5 }}
                                className={`w-3.5 h-3.5 rounded-full border border-[#D4AF37] ${
                                  isAIScanning ? "bg-brand-cyan" : "bg-brand-purple"
                                }`}
                              />
                              <span className="text-[7.5px] font-mono text-stone-500 mt-1">N_0{idx+1}</span>
                            </div>
                          ))}
                        </div>

                        {/* Key facts detected list */}
                        <div className="space-y-2 mt-4">
                          <span className="text-[10px] font-mono text-stone-400 font-bold uppercase tracking-wider block">Telemetric Logs:</span>
                          {selectedAIProfile.features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-2 text-[11px] font-mono text-[#5C564F]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Progress Loader and Output Confidence */}
                    <div className="mt-6 pt-4 border-t border-brand-purple/10">
                      {isAIScanning ? (
                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-stone-500 mb-1.5 font-bold">
                            <span>Forward Propagating Tensors...</span>
                            <span>{scanProgress}%</span>
                          </div>
                          <div className="w-full bg-[#FAF6EE] h-2 rounded-full overflow-hidden border border-brand-purple/10">
                            <div className="bg-brand-purple h-full rounded-full transition-all duration-100" style={{ width: `${scanProgress}%` }} />
                          </div>
                        </div>
                      ) : (
                        <div className="bg-white border border-brand-purple/15 p-3.5 rounded-2xl flex items-center justify-between shadow-sm">
                          <div>
                            <span className="text-[9px] font-mono text-[#8C6F3B] font-bold tracking-widest uppercase">Target Result</span>
                            <h4 className="text-sm font-display font-extrabold text-[#2D2A26] leading-none mt-1">
                              {detectedConfidence > 0 ? selectedAIProfile.expression : "Awaiting Compiler"}
                            </h4>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] font-mono text-[#827A71] block font-bold">CONFIDENCE</span>
                            <span className="text-base font-mono font-bold text-brand-orange">
                              {detectedConfidence > 0 ? `${detectedConfidence}%` : "0.0%"}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                  </div>

                </div>

              </motion.div>
            )}

            {/* TAB 2: ROBO-ROVER LIGHTNING BLOCK CODE */}
            {activeTab === "rover" && (
              <motion.div
                key="rover-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
              >
                
                {/* Left Side Program Structure Editor */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 bg-brand-cyan/15 border border-brand-cyan/30 text-[#8C6F3B] rounded-md inline-block mb-3">
                      Core Concept: Algorithmic Logic
                    </span>
                    <h3 className="text-xl font-display font-extrabold text-[#2D2A26] tracking-tight leading-tight">
                      Robotic Blockly Logic Canvas
                    </h3>
                    <p className="text-xs text-[#5C564F] mt-2.5 leading-relaxed">
                      In weeks 2 &amp; 3, kids learn to organize control flow. Choose an visual macro logic recipe below, watch the code highlight step-by-step, and observe the rover's physical reaction on our telemetry Martian sandbox.
                    </p>

                    {/* Choose Preset Segment */}
                    <div className="mt-5 space-y-2.5">
                      <p className="text-[10px] font-mono text-[#827A71] tracking-wider font-extrabold uppercase mb-2">SELECT LOGIC PRESET:</p>
                      
                      <div className="grid grid-cols-3 gap-2">
                        {(["simple", "obstacle", "advanced"] as const).map((key) => (
                          <button
                            key={key}
                            onClick={() => changePreset(key)}
                            disabled={isRoverRunning}
                            className={`p-2.5 rounded-xl border font-bold text-center text-[11px] capitalize tracking-wide transition-all cursor-pointer ${
                              selectedPreset === key
                                ? "bg-white border-brand-purple text-[#2D2A26] shadow-sm font-extrabold"
                                : "bg-[#FAF9F5] border-transparent text-[#5C564F] hover:bg-stone-150 disabled:opacity-50"
                            }`}
                          >
                            {key === "simple" ? "Basic Drive" : key === "obstacle" ? "Avoid Crater" : "Loop Search"}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Blockly Container Block stack */}
                    <div className="mt-6 space-y-2.5 bg-stone-50 p-4 border border-brand-purple/10 rounded-2xl">
                      <div className="flex justify-between items-center text-[9px] font-mono text-[#8C6F3B] uppercase tracking-wider mb-2 font-bold">
                        <span>WORKSPACE // SCRIPT EDITOR</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      </div>

                      {ROVER_PRESETS[selectedPreset].map((block, idx) => (
                        <motion.div
                          key={block.id}
                          animate={roverStepIndex === idx ? { scale: 1.03, x: 4 } : {}}
                          className={`p-3 rounded-xl border-l-4 text-xs font-mono font-bold tracking-normal transition-all flex items-center gap-2 ${
                            roverStepIndex === idx
                              ? "bg-stone-900 text-brand-cyan border-brand-cyan shadow-md"
                              : block.color
                          }`}
                        >
                          <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${roverStepIndex === idx ? "bg-brand-cyan text-stone-900 animate-spin" : "bg-stone-200 text-stone-600"}`}>
                            {idx + 1}
                          </span>
                          <span>{block.label}</span>
                        </motion.div>
                      ))}
                    </div>

                  </div>

                  {/* Simulator Control Board */}
                  <div className="mt-8 pt-6 border-t border-brand-purple/10 flex gap-3">
                    <button
                      onClick={executeRoverScript}
                      disabled={isRoverRunning}
                      className="flex-grow bg-gradient-to-r from-brand-purple to-brand-cyan text-stone-900 font-bold py-3 px-5 rounded-xl border border-[#C59B27]/25 shadow-md flex items-center justify-center gap-2.5 group cursor-pointer disabled:opacity-50"
                    >
                      <Play className="w-4 h-4 text-brand-purple shrink-0 group-hover:scale-110 transition-transform" />
                      <span>{isRoverRunning ? "Rover Driving..." : "Execute Script"}</span>
                    </button>

                    <button
                      onClick={resetRover}
                      disabled={isRoverRunning}
                      className="p-3 bg-white hover:bg-stone-50 border border-brand-purple/20 text-[#5C564F] hover:text-[#2D2A26] rounded-xl transition-colors cursor-pointer flex items-center justify-center"
                      title="Reset Position"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                </div>

                {/* Right Side Telemetry Martian Sandbox Visual Grid representation */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div className="bg-stone-900 p-5 rounded-3xl border border-brand-purple/15 text-white shadow-xl flex-grow flex flex-col justify-between">
                    
                    {/* Sandbox Grid Title bar */}
                    <div className="flex justify-between items-center text-[10px] font-mono tracking-wider font-extrabold text-[#E5C368] mb-4">
                      <span>TELEMETRY: SENSORY_MAP_RAW</span>
                      <span>CHIPS SECURED: {roverCollectedCount} / 2</span>
                    </div>

                    {/* Martian Landscape simulator grid representation (5x5) */}
                    <div className="grid grid-cols-5 gap-1.5 aspect-square max-w-[340px] mx-auto w-full bg-stone-950 p-3 rounded-2xl border border-brand-purple/10 relative">
                      
                      {/* Interactive Cells */}
                      {Array.from({ length: 25 }).map((_, i) => {
                        const col = i % 5;
                        const row = Math.floor(i / 5);
                        
                        const isRoverCell = roverX === col && roverY === row;
                        
                        // Craters / Obstacles coordinates
                        const isCraterCell = (row === 1 && col === 4) || (row === 3 && col === 1);
                        // Crystals coordinates
                        const isCrystalCell = (row === 0 && col === 2) || (row === 2 && col === 3);

                        return (
                          <div
                            key={i}
                            className={`aspect-square rounded-lg border transition-all flex items-center justify-center relative ${
                              isRoverCell
                                ? "bg-gradient-to-tr from-brand-purple/30 to-brand-cyan/20 border-brand-cyan"
                                : isCraterCell
                                ? "bg-red-500/10 border-red-500/30"
                                : isCrystalCell
                                ? "bg-amber-500/10 border-amber-500/20"
                                : "bg-stone-900/40 border-stone-800/40"
                            }`}
                          >
                            {/* Grid labels */}
                            <span className="absolute bottom-0.5 right-1 text-[6.5px] font-mono text-stone-700">{col},{row}</span>

                            {/* Render Crater Obstacle */}
                            {isCraterCell && (
                              <span className="text-base select-none animate-pulse">🌋</span>
                            )}

                            {/* Render Space Crystals with gold spark glow */}
                            {isCrystalCell && (
                              <div className="relative">
                                {roverCollectedCount > 0 && selectedPreset === "simple" && row === 0 && col === 2 ? (
                                  <span className="text-xs select-none opacity-20">Collected</span>
                                ) : (
                                  <motion.div
                                    animate={{ scale: [0.9, 1.1, 0.9] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    className="text-base filter drop-shadow-[0_0_6px_rgba(245,158,11,0.5)] cursor-default"
                                  >
                                    💎
                                  </motion.div>
                                )}
                              </div>
                            )}

                            {/* Render Active Rover */}
                            {isRoverCell && (
                              <motion.div
                                layoutId="rover-element"
                                className="relative z-10 w-9 h-9 bg-white border border-brand-purple rounded-full flex items-center justify-center shadow-lg transform"
                                style={{ transform: `rotate(${roverAngle}deg)` }}
                              >
                                <Bot className="w-5 h-5 text-stone-900" />
                                <div className="absolute -top-1 w-1.5 h-1.5 bg-brand-orange rounded-full animate-ping" />
                              </motion.div>
                            )}
                          </div>
                        );
                      })}

                    </div>

                    {/* Console Debug output panel */}
                    <div className="mt-5 bg-stone-950 border border-stone-800 p-3 rounded-2xl font-mono text-[10px] text-stone-300">
                      <div className="flex items-center gap-1.5 text-brand-cyan mb-2 border-b border-stone-800 pb-1.5 font-bold">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>KIDROVE_LIVE_CONSOLE.log</span>
                      </div>
                      <div className="space-y-1 max-h-24 overflow-y-auto">
                        {roverLogs.slice(-4).map((log, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span className="text-stone-600 font-bold">❯</span>
                            <span className="text-stone-300">{log}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
