"""Listening study companion. Requires NumPy >= 1.20 and ffmpeg on PATH.

Place the three MP3 files beside this script and run python3 measure-similarity.py.
The reference is the block-chord E major triad version. Only corresponding time
frames are compared. No onset shifting or time warping is applied.
"""
from pathlib import Path
import subprocess

import numpy as np


RATE = 22050
SIZE, HOP = 2048, 512


def normalised_spectrum(take):
    audio = Path(__file__).with_name(take + ".mp3")
    data = subprocess.check_output([
        "ffmpeg", "-nostdin", "-v", "error", "-i", str(audio),
        "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-"
    ])
    pcm = np.frombuffer(data, dtype="<f4")[:10 * RATE]
    if pcm.size != 10 * RATE:
        raise ValueError(f"{audio.name} must be at least 10 seconds long.")
    frames = np.lib.stride_tricks.sliding_window_view(pcm, SIZE)[::HOP]
    spectrum = np.abs(np.fft.rfft(frames * np.hanning(SIZE), axis=1))
    norms = np.linalg.norm(spectrum, axis=1, keepdims=True)
    return spectrum / np.maximum(1e-10, norms)


def compare():
    reference = normalised_spectrum("triad")
    centres = (np.arange(len(reference)) * HOP + SIZE / 2) / RATE
    fourth = (centres >= 6) & (centres < 8)
    print(f"{'Take':12} {'Phrase':>9} {'Chord 4':>9}")
    for name in ("triad", "seventh", "arpeggio"):
        similarity = (reference * normalised_spectrum(name)).sum(axis=1)
        print(f"{name:12} {similarity.mean():9.3f} {similarity[fourth].mean():9.3f}")


if __name__ == "__main__":
    compare()
