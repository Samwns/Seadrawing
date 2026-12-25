package com.samwns.seadrawing;

public final class ReleaseVersionTest {
    public static void main(String[] args) {
        for (String tag : new String[]{"v0.4.3", "0.4.10", "v0.5.0", "v1.0.0"})
            if (!ReleaseVersion.newer(tag, "0.4.2")) throw new AssertionError(tag);
        for (String tag : new String[]{"v0.4.2", "0.4.1", "v0.3.99", "v1.0.0-beta", "v5", "", "v9999999999.0.0"})
            if (ReleaseVersion.newer(tag, "0.4.2")) throw new AssertionError(tag);
    }
}
