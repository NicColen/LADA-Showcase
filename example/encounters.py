"""Audit linked survey images and preserve previously assigned test groups.

This standalone model uses fictional records and explicit identity links.
Run with Python 3.10+ using only the standard library.
"""

import argparse
import json
from collections import defaultdict
from dataclasses import dataclass, replace
from fractions import Fraction


@dataclass(frozen=True)
class Frame:
    name: str
    encounter: str
    proposed: str
    individuals: tuple[str, ...] = ()
    frozen: str | None = None
    machine_only: bool = False


FRAMES = (
    Frame("A", "dawn", "test", frozen="test"),
    Frame("B", "dawn", "train", ("bird-7",)),
    Frame("C", "noon", "validation", ("bird-7",)),
    Frame("D", "dusk", "train", machine_only=True),
    Frame("E", "marsh", "validation"),
)


def connected_frames(frames: tuple[Frame, ...]) -> list[tuple[Frame, ...]]:
    """Traverse a bipartite graph of photos and their typed evidence links."""
    index = defaultdict(list)
    links = {}
    for frame in frames:
        if not frame.name or frame.name in links:
            raise ValueError("Each photo needs a distinct name.")
        if not frame.encounter or not all(frame.individuals):
            raise ValueError("Evidence identifiers must be non-empty.")
        keys = [("encounter", frame.encounter)]
        keys.extend(("individual", identity) for identity in frame.individuals)
        links[frame.name] = keys
        for key in keys:
            index[key].append(frame)

    visited = set()
    groups = []
    for first in sorted(frames, key=lambda f: f.name):
        if first.name in visited:
            continue
        pending = [first]
        members = []
        while pending:
            current = pending.pop()
            if current.name in visited:
                continue
            visited.add(current.name)
            members.append(current)
            for key in links[current.name]:
                # Expand even a large encounter only once.
                pending.extend(index.pop(key, ()))
        groups.append(tuple(sorted(members, key=lambda f: f.name)))
    return groups


def resolve(group: tuple[Frame, ...]) -> str:
    """Preserve a protected partition and hold inconsistent evidence for review."""
    if not group:
        raise ValueError("A group needs a photo.")
    partitions = {"train", "validation", "test"}
    if any(f.proposed not in partitions or
           (f.frozen is not None and f.frozen not in partitions) for f in group):
        raise ValueError("Unknown partition.")
    protected = {f.frozen for f in group if f.frozen is not None}
    if len(protected) > 1:
        return "HOLD"
    if any(f.machine_only for f in group):
        return "HOLD" if protected - {"train"} else "train"
    if protected:
        return next(iter(protected))
    # Leave unprotected groups with inconsistent proposals for review.
    proposed = {f.proposed for f in group}
    return next(iter(proposed)) if len(proposed) == 1 else "HOLD"


def crossing_probability(size: int) -> Fraction:
    """Chance a related group spans partitions under independent 70/15/15 draws."""
    if not isinstance(size, int) or isinstance(size, bool) or size < 1:
        raise ValueError("Group size must be a positive integer.")
    return 1 - sum(Fraction(p, 100) ** size for p in (70, 15, 15))


def scenario(linked: bool = True, machine: bool = False) -> tuple[Frame, ...]:
    """Only photo C changes. The original release and photo A remain fixed."""
    return tuple(
        replace(f, individuals=f.individuals if linked else (), machine_only=machine)
        if f.name == "C" else f
        for f in FRAMES
    )


def audit(frames: tuple[Frame, ...]) -> list[dict]:
    """Summarize proposed boundaries and the resolution for each connected group."""
    return [
        {
            "photos": [f.name for f in group],
            "crosses": len({f.proposed for f in group}) > 1,
            "decision": resolve(group),
        }
        for group in connected_frames(frames)
    ]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--unlink", action="store_true", help="remove C's identity link to B")
    parser.add_argument("--machine", action="store_true", help="make C training-only")
    parser.add_argument("--json", action="store_true", help="return machine-readable groups")
    args = parser.parse_args()
    frames = scenario(linked=not args.unlink, machine=args.machine)
    groups = audit(frames)
    if args.json:
        print(json.dumps(groups, indent=2))
        return
    crossings = sum(group["crosses"] for group in groups)
    print(f"{len(frames)} photos | {len(groups)} groups | groups crossing proposed splits = {crossings}")
    for group in groups:
        print(f"  {' + '.join(group['photos']):<11} -> {group['decision']}")
    largest = max(len(group["photos"]) for group in groups)
    risk = float(crossing_probability(largest))
    print(f"Independent 70/15/15 draws, group of {largest}: {risk:.3%} chance of crossing splits.")


if __name__ == "__main__":
    main()
