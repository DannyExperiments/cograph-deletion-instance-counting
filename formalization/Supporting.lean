import Std

namespace CographCounting

def Subset {α : Type} (s t : α → Prop) : Prop := ∀ v, s v → t v

/-- For an upward-closed deletion property, testing single reinsertions
    detects every proper valid deletion subset. -/
theorem oneReinsertionDetects {α : Type} (works : (α → Prop) → Prop)
    (upward : ∀ {s t}, Subset s t → works s → works t)
    {s t : α → Prop} (hst : Subset t s) (ht : works t)
    (proper : ∃ v, s v ∧ ¬ t v) :
    ∃ v, s v ∧ works (fun w => s w ∧ w ≠ v) := by
  obtain ⟨v, hvs, hvt⟩ := proper
  refine ⟨v, hvs, upward ?_ ht⟩
  intro w hw
  refine ⟨hst w hw, ?_⟩
  intro eq
  subst w
  exact hvt hw

/-- If a pattern of order four meets the core, at most three of its
    distinct vertices are in the residual. -/
theorem residualTypeSize {core residual : Nat}
    (covers : core + residual = 4) (coreHit : 1 ≤ core) : residual ≤ 3 := by
  omega

#print axioms oneReinsertionDetects
#print axioms residualTypeSize
end CographCounting
