export interface Project {
    id: string;
    title: string;
    description: string;
    fullDescription: string;
    image: string;
    imageAlt: string;
    tags: string[];
    liveUrl?: string;
    githubUrl?: string;
    overview: string;
    features: string[];
    technologies: string[];
    process: string;
  }
  
  export const projects: Project[] = [
    {
      id: 'battle-royale',
      title: 'Battle Royale Arena',
      description: 'Intense multiplayer battle royale game with dynamic environments and realistic physics.',
      fullDescription: 'An action-packed battle royale experience featuring 100-player matches, destructible environments, and cutting-edge graphics powered by Unreal Engine 5.',
      image: 'https://c.animaapp.com/mig1vdwffZVsEt/img/ai_4.png',
      imageAlt: 'sci fi environment preview',
      tags: ['Unreal Engine 5', 'Multiplayer', 'C++'],
      liveUrl: '#',
      githubUrl: '#',
      overview: 'Battle Royale Arena is a next-generation multiplayer shooter that pushes the boundaries of what\'s possible in online gaming. Built from the ground up with Unreal Engine 5, it features stunning visuals powered by Lumen and Nanite, smooth gameplay, and innovative mechanics that keep players engaged.',
      features: [
        'Support for 100 concurrent players with optimized netcode using Unreal\'s replication system',
        'Fully destructible environments using Chaos Physics simulation',
        'Dynamic weather system with real-time lighting affecting gameplay and visibility',
        'Cross-platform play between PC and consoles',
        'Seasonal content updates with new maps and game modes',
        'Advanced character customization with photorealistic graphics',
      ],
      technologies: ['Unreal Engine 5', 'C++', 'Blueprints', 'Chaos Physics', 'Lumen', 'Nanite', 'Unreal Networking'],
      process: 'The development process involved extensive prototyping of core mechanics using Unreal Engine 5\'s Blueprint system, followed by C++ optimization for performance-critical systems. We implemented Unreal\'s built-in networking framework to handle the high player count while maintaining smooth 60fps performance. The destructible environment system leveraged Chaos Physics for realistic destruction effects, carefully optimized to balance visual fidelity with performance across multiple platforms.',
    },
    {
      id: 'fps-tactical',
      title: 'Tactical FPS',
      description: 'Strategic first-person shooter with emphasis on teamwork and tactical gameplay.',
      fullDescription: 'A competitive tactical shooter that rewards strategic thinking and team coordination over pure reflexes, built with Unreal Engine 4.',
      image: 'https://c.animaapp.com/mig1vdwffZVsEt/img/ai_5.png',
      imageAlt: 'fps game level render',
      tags: ['Unreal Engine 4', 'Networking', 'C++'],
      liveUrl: '#',
      overview: 'Tactical FPS brings a fresh take on competitive shooters by emphasizing strategy and communication. Built with Unreal Engine 4, it features realistic ballistics, advanced AI, and stunning visual fidelity that enhances the tactical gameplay experience.',
      features: [
        'Unique operator system with specialized abilities and loadouts',
        'Destructible walls and floors using Unreal\'s destruction system',
        'Realistic ballistics and weapon handling with advanced recoil patterns',
        'Competitive ranked mode with seasonal rewards and leaderboards',
        'Comprehensive replay and spectator system with cinematic camera controls',
        'Advanced AI opponents with tactical behavior trees',
      ],
      technologies: ['Unreal Engine 4', 'C++', 'Blueprints', 'Unreal Networking', 'Behavior Trees', 'Animation Blueprints'],
      process: 'Development focused on creating a balanced competitive experience using Unreal Engine 4\'s robust toolset. We conducted extensive playtesting sessions to fine-tune weapon balance and map design. The networking architecture leveraged Unreal\'s replication system to minimize latency and ensure fair gameplay across different connection speeds. AI opponents were created using Behavior Trees for intelligent tactical decision-making.',
    },
    {
      id: 'action-adventure',
      title: 'Action Adventure',
      description: 'Story-driven action game with stunning visuals and engaging combat mechanics.',
      fullDescription: 'An epic single-player adventure combining cinematic storytelling with fluid combat and exploration, powered by Unreal Engine 5.',
      image: 'https://c.animaapp.com/mig1vdwffZVsEt/img/assassins_creed_png22.png',
      imageAlt: 'action hero character front',
      tags: ['Unreal Engine 5', 'Single Player', 'Animation'],
      githubUrl: '#',
      overview: 'Action Adventure delivers a compelling narrative experience wrapped in photorealistic visuals powered by Unreal Engine 5\'s Lumen and Nanite technologies. Players embark on a journey through diverse, meticulously crafted environments while uncovering an ancient mystery.',
      features: [
        'Fluid combat system with combo chains and special abilities using Animation Blueprints',
        'Branching narrative with multiple endings and player choices',
        'Vast open world with hidden secrets, side quests, and dynamic weather',
        'Advanced character customization system with real-time preview',
        'Photo mode with extensive camera controls and post-processing effects',
        'Cinematic cutscenes using Sequencer for movie-quality storytelling',
      ],
      technologies: ['Unreal Engine 5', 'C++', 'Blueprints', 'Sequencer', 'Lumen', 'Nanite', 'Animation Blueprints', 'MetaHuman'],
      process: 'The project began with a strong narrative foundation, which informed all design decisions. We used Unreal Engine 5\'s MetaHuman Creator for realistic character models and motion capture for authentic animations. The combat system was built using Animation Blueprints and State Machines for responsive, impactful gameplay. Environmental storytelling was a key focus, with each location carefully crafted using Unreal\'s World Partition system for seamless open-world streaming.',
    },
    {
      id: 'mobile-runner',
      title: 'Endless Runner',
      description: 'Fast-paced mobile game with procedural level generation and addictive gameplay.',
      fullDescription: 'A mobile endless runner that combines simple controls with challenging obstacles and power-ups, optimized for mobile using Unreal Engine 4.',
      image: 'https://c.animaapp.com/mig1vdwffZVsEt/img/imgbin-assassin-s-creed-iii-assassin-s-creed-origins-ryu-video-game-character-syndicate-8g3chb6v6bblmnimvaee1cjtc-removebg-preview.png',
      imageAlt: 'action hero character',
      tags: ['Unreal Engine 4', 'Mobile', 'Procedural'],
      liveUrl: '#',
      overview: 'Endless Runner brings arcade-style action to mobile devices with intuitive touch controls and progressively challenging gameplay. Built with Unreal Engine 4, it features stunning visuals while maintaining excellent performance on mobile devices. The procedural generation system ensures every run feels fresh and exciting.',
      features: [
        'Procedural level generation for infinite replayability using Blueprint algorithms',
        'Multiple characters with unique abilities and unlockable skins',
        'Daily challenges and global leaderboards with cloud save',
        'Power-up system with strategic depth and visual effects',
        'Optimized for battery life and performance on iOS and Android',
        'Beautiful particle effects and smooth animations',
      ],
      technologies: ['Unreal Engine 4', 'C++', 'Blueprints', 'Mobile Rendering', 'Procedural Generation', 'Unreal Analytics'],
      process: 'Mobile optimization was paramount throughout development using Unreal Engine 4\'s mobile rendering pipeline. We implemented object pooling, LOD systems, and texture streaming to maintain 60fps on a wide range of devices. The procedural generation algorithm was built using Blueprints and tuned to create fair but challenging obstacle patterns that scale with player skill. Extensive testing was done across various Android and iOS devices to ensure consistent performance.',
    },
    {
      id: 'vr-experience',
      title: 'VR Combat Simulator',
      description: 'Immersive virtual reality combat training simulation with realistic mechanics.',
      fullDescription: 'A cutting-edge VR experience that puts players in intense combat scenarios with realistic weapon handling and physics, built with Unreal Engine 4 VR framework.',
      image: 'https://c.animaapp.com/mig1vdwffZVsEt/img/ai_4.png',
      imageAlt: 'sci fi environment preview',
      tags: ['Unreal Engine 4', 'VR', 'Physics'],
      overview: 'VR Combat Simulator leverages Unreal Engine 4\'s VR framework to create an unparalleled training experience. Every aspect is designed to feel authentic, from weapon weight to environmental interactions, with stunning visuals that enhance immersion.',
      features: [
        'Realistic weapon physics and handling with haptic feedback',
        'Full-body inverse kinematics for natural movement and presence',
        'Dynamic AI opponents with tactical behavior using Behavior Trees',
        'Multiple training scenarios and difficulty levels',
        'Performance tracking and improvement metrics with detailed analytics',
        'Advanced locomotion system with comfort options to prevent motion sickness',
      ],
      technologies: ['Unreal Engine 4', 'VR Framework', 'C++', 'Blueprints', 'Chaos Physics', 'SteamVR', 'Oculus SDK', 'OpenXR'],
      process: 'VR development required special attention to comfort and immersion using Unreal Engine 4\'s VR tools. We implemented smooth locomotion options, comfort settings, and optimized rendering to maintain 90fps to minimize motion sickness. The weapon handling system uses Unreal\'s physics system to create authentic feedback through haptics. Extensive playtesting was conducted to ensure comfortable VR experiences for users of all VR tolerance levels.',
    },
    {
      id: 'strategy-game',
      title: 'Real-Time Strategy',
      description: 'Complex strategy game with base building, resource management, and tactical combat.',
      fullDescription: 'A deep strategy experience that challenges players to build, manage, and defend their base while conquering opponents, built with Unreal Engine 4.',
      image: 'https://c.animaapp.com/mig1vdwffZVsEt/img/ai_5.png',
      imageAlt: 'fps game level render',
      tags: ['Unreal Engine 4', 'Strategy', 'AI'],
      liveUrl: '#',
      githubUrl: '#',
      overview: 'Real-Time Strategy combines classic RTS gameplay with modern quality-of-life features, powered by Unreal Engine 4. Players must balance economy, military, and technology while adapting to opponent strategies in visually stunning battles.',
      features: [
        'Three unique factions with distinct playstyles and units',
        'Advanced AI with multiple difficulty levels using Behavior Trees and EQS',
        'Comprehensive unit control and formation system with group commands',
        'Multiplayer with matchmaking and tournaments using Unreal\'s networking',
        'Map editor for custom scenarios with full modding support',
        'Optimized rendering to handle thousands of units simultaneously',
      ],
      technologies: ['Unreal Engine 4', 'C++', 'Blueprints', 'Behavior Trees', 'EQS (Environment Query System)', 'Unreal Networking', 'RTS Framework'],
      process: 'Using Unreal Engine 4 allowed us to leverage its robust RTS-friendly systems while optimizing specifically for strategy gameplay. The AI system uses Behavior Trees and Environment Query System (EQS) to create intelligent, challenging opponents. Unit management was optimized using instanced rendering and efficient culling to handle thousands of units. Extensive balancing was done through community feedback and competitive play, with regular updates based on player data.',
    },
  ];
  