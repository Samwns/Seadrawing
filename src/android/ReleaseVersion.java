package com.samwns.seadrawing;

final class ReleaseVersion {
    // GitHub publishes stable tags in the form vMAJOR.MINOR.PATCH.
    static boolean newer(String tag, String installed) {
        if (!tag.matches("v?[0-9]{1,9}(\\.[0-9]{1,9}){2}")
                || !installed.matches("[0-9]{1,9}(\\.[0-9]{1,9}){2}")) return false;
        String[] remote = tag.replaceFirst("^v", "").split("\\.");
        String[] local = installed.split("\\.");
        for (int i = 0; i < 3; ++i) {
            int cmp = Integer.compare(Integer.parseInt(remote[i]), Integer.parseInt(local[i]));
            if (cmp != 0) return cmp > 0;
        }
        return false;
    }
}
