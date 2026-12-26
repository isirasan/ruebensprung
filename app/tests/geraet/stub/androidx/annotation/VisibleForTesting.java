package androidx.annotation; public @interface VisibleForTesting { int otherwise() default 0; int PRIVATE=2,PACKAGE_PRIVATE=3,PROTECTED=4,NONE=5; }
