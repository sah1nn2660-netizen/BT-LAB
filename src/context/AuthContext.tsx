import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { UserProfile, AuthContextType } from '../types/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Profil verilerini çekme
  const fetchProfile = useCallback(async (userId: string, currentUser?: User | null) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (!error && data) {
        setProfile(data);
      } else {
        // Profil tablosunda henüz yoksa user_metadata'dan türet
        const u = currentUser || user;
        setProfile({
          id: userId,
          email: u?.email || null,
          full_name: u?.user_metadata?.full_name || null,
        });
      }
    } catch {
      // Hata durumunda temel kullanıcı bilgilerini kullan
      const u = currentUser || user;
      setProfile({
        id: userId,
        email: u?.email || null,
        full_name: u?.user_metadata?.full_name || null,
      });
    }
  }, [user]);

  // İlk yüklemede mevcut oturumu kontrol et
  useEffect(() => {
    async function getInitialSession() {
      try {
        const { data: { session: initSession } } = await supabase.auth.getSession();
        setSession(initSession);
        setUser(initSession?.user ?? null);
        if (initSession?.user) {
          await fetchProfile(initSession.user.id, initSession.user);
        }
      } catch (err) {
        console.error('Oturum bilgisi alınırken hata:', err);
      } finally {
        setIsLoading(false);
      }
    }

    getInitialSession();

    // Oturum değişikliklerini dinle
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, newSession) => {
        setSession(newSession);
        setUser(newSession?.user ?? null);
        if (newSession?.user) {
          await fetchProfile(newSession.user.id, newSession.user);
        } else {
          setProfile(null);
        }
        setIsLoading(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [fetchProfile]);

  // Giriş Yap (Sign In)
  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      return { error: error ? new Error(error.message) : null };
    } catch (err: any) {
      return { error: err };
    }
  };

  // Kayıt Ol (Sign Up)
  const signUp = async (email: string, password: string, fullName?: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName?.trim() || '',
          },
        },
      });

      if (error) {
        return { error: new Error(error.message) };
      }

      // Kullanıcı kaydedildiyse profil kaydını garanti et
      if (data.user) {
        try {
          await supabase.from('profiles').upsert({
            id: data.user.id,
            email: data.user.email,
            full_name: fullName?.trim() || '',
          });
        } catch {
          // Trigger veya tablo izinleri daha sonra eşitlenebilir
        }
      }

      return { error: null };
    } catch (err: any) {
      return { error: err };
    }
  };

  // Çıkış Yap (Sign Out)
  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error('Çıkış yapılırken hata:', err);
    } finally {
      setUser(null);
      setSession(null);
      setProfile(null);
    }
  };

  // Profili yenile
  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id, user);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        isLoading,
        signIn,
        signUp,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
