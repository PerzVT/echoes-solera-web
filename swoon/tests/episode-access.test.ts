import { describe, expect, it } from "vitest";
import { episodeAccess, episodesOf, episodeTitle, flagshipSeries, type FlagshipSeries } from "@/data/catalog";

describe("episode access", () => {
  it("locks only the newest released episode of each series", () => {
    for (const series of flagshipSeries) {
      const episodes = episodesOf(series);
      const access = episodes.map((episode) => episodeAccess(series, episode));
      expect(access.at(-1), series.slug).toBe("early");
      expect(access.slice(0, -1).every((state) => state === "free"), series.slug).toBe(true);
    }
  });

  it("moves the lock to the newest released episode when later ones are not out", () => {
    const [series] = flagshipSeries;
    if (!series) throw new Error("catalog needs a flagship series");
    const episodes = episodesOf(series);
    const withUpcoming: FlagshipSeries = {
      ...series,
      seasons: [{ number: 1, title: "", episodes: episodes.map((episode, index) => ({ ...episode, upcoming: index === episodes.length - 1 })) }],
    };
    const states = episodesOf(withUpcoming).map((episode) => episodeAccess(withUpcoming, episode));
    expect(states.at(-1)).toBe("upcoming");
    expect(states.at(-2)).toBe("early");
  });

  it("names an episode by its title and falls back to its label", () => {
    const episode = episodesOf(flagshipSeries[0] as FlagshipSeries)[0];
    if (!episode) throw new Error("missing episode");
    expect(episodeTitle(episode)).toBe(episode.title);
    expect(episodeTitle({ ...episode, title: undefined })).toBe(episode.label);
  });
});
