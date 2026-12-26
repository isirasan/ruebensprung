package androidx.test.platform.app; import android.app.*; import android.content.Intent;
public class AppComponentFactoryRegistry { public static AppComponentFactory f; public static void setAppComponentFactory(AppComponentFactory x){f=x;} public static AppComponentFactory getAppComponentFactory(){return f;}
 public static Application instantiateApplication(ClassLoader c,String n)throws InstantiationException,IllegalAccessException,ClassNotFoundException{return f==null?null:f.instantiateApplication(c,n);}
 public static Activity instantiateActivity(ClassLoader c,String n,Intent i)throws InstantiationException,IllegalAccessException,ClassNotFoundException{return f==null?null:f.instantiateActivity(c,n,i);} }
