/**
 * Joe Fenix Method - Biogenetic & Bioelectric Telemetry Calculator (EM-Calc v2.0)
 * Integrates: Build · Protect · Fuel -> Mitochondrial Biogenesis (-70mV) -> Biological Adult
 */
class EMCalculator {
  constructor() {
    this.baselines = {
      membraneVoltage: -70,
      somaticNodes: 38,
      hpaStressThreshold: 65,
      protocolCycle: '90_DAYS_ON_MONTH_4_OFF'
    };
  }

  recommendProtocol(inputs) {
    const age = Number(inputs.age) || 35;
    const gender = (inputs.gender || 'male').toLowerCase();
    const goal = (inputs.goal || 'executive').toLowerCase();

    if (age <= 22) return 'teens';
    if (age >= 55) return 'long';
    if (goal === 'apex' || goal === 'sport' || goal === 'founder') return 'apex';
    if (gender === 'female') return 'lady';
    return 'man';
  }

  calculateMatrixProfile(inputs) {
    const stressLevel = Number(inputs.stress) || 50;
    const sleepQuality = Number(inputs.sleep) || 50;
    const somaticMisalignment = Boolean(inputs.posturalIssue);
    const recommendedProfile = this.recommendProtocol(inputs);

    let hpaOverloadIndex = Math.round((stressLevel * 0.6) + ((100 - sleepQuality) * 0.4));
    if (somaticMisalignment) hpaOverloadIndex += 12;
    hpaOverloadIndex = Math.min(100, Math.max(0, hpaOverloadIndex));

    const status = hpaOverloadIndex >= this.baselines.hpaStressThreshold
      ? 'CRITICAL_DEVIATION'
      : 'SUBOPTIMAL_BALANCE';

    return {
      timestamp: new Date().toISOString(),
      foundationPhase: 'BUILD_PROTECT_FUEL',
      recommendedProfile: recommendedProfile,
      hpaOverloadIndex: hpaOverloadIndex,
      status: status,
      vectors: {
        mvp: { active: true, targetVoltage: `${this.baselines.membraneVoltage}mV`, priority: hpaOverloadIndex > 60 ? 'HIGH' : 'STANDARD' },
        cob: { active: hpaOverloadIndex >= 50, cortisolOverride: hpaOverloadIndex >= 50 },
        emr: { active: true, epigeneticReset: true },
        sas: { active: somaticMisalignment, nodesSynchronized: this.baselines.somaticNodes },
        hpa: { active: status === 'CRITICAL_DEVIATION', amplificationSeal: true }
      }
    };
  }
}

if (typeof window !== 'undefined') window.EMCalculator = EMCalculator;

