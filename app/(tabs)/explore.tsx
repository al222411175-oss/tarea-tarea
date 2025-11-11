import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';

export default function ExploreScreen() {
  const pageSize = 200;
  const [page, setPage] = useState(1);
  const [goto, setGoto] = useState('1');
  const [selected, setSelected] = useState(0);
  const listRef = useRef<FlatList>(null);
  const [userName, setUserName] = useState('');

  const TOTAL = 200; 
  const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const data = useMemo(
    () => Array.from({ length: TOTAL }, (_, i) => ({ id: i + 1, title: `${days[i % 7]} ${i + 1}` })),
    []
  );
  const totalPages = Math.ceil(TOTAL / pageSize);

  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return data.slice(start, start + pageSize);
  }, [data, page, pageSize]);

  const absolute = (page - 1) * pageSize + selected + 1;

  const moveToAbsolute = (n: number) => {
    const clamped = Math.max(1, Math.min(TOTAL, n));
    const newPage = Math.ceil(clamped / pageSize);
    const indexInPage = (clamped - 1) % pageSize;
    setPage(newPage);
    setSelected(indexInPage);
    setGoto(String(clamped));
    
    setTimeout(() => {
      try {
        listRef.current?.scrollToIndex({ index: indexInPage, animated: true });
      } catch {}
    }, 0);
  };

  const prev = () => moveToAbsolute(absolute - 1);
  const next = () => moveToAbsolute(absolute + 1);
  const go = () => {
    const n = Number(goto);
    if (!Number.isNaN(n)) moveToAbsolute(n);
  };

  useEffect(() => {
   
    setTimeout(() => {
      try {
        listRef.current?.scrollToIndex({ index: selected, animated: true });
      } catch {}
    }, 0);
  }, [page]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista</Text>
      <Text style={styles.caption}>
        Total: {TOTAL} ítems • Página {page} de {totalPages} • Día seleccionado: {absolute}
      </Text>

      <View style={styles.userWrap}>
        <TextInput
          placeholder="Nombre del usuario"
          value={userName}
          onChangeText={setUserName}
          style={styles.input}
        />
      </View>

      <FlatList
        ref={listRef}
        style={styles.list}
        data={pageData}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={[styles.row, item.id === absolute ? styles.rowActive : null]}>
            <Text style={styles.rowText}>{item.title}</Text>
            <Text style={styles.userText}>Usuario: {userName || 'Sin nombre'}</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        onScrollToIndexFailed={() => {}}
      />

      <View style={styles.controls}>
        <TouchableOpacity onPress={prev} style={[styles.btn, absolute === 1 && styles.btnDisabled]} disabled={absolute === 1}>
          <Text style={styles.btnText}>Anterior</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={next} style={[styles.btn, absolute === TOTAL && styles.btnDisabled]} disabled={absolute === TOTAL}>
          <Text style={styles.btnText}>Siguiente</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.gotoWrap}>
        <TextInput
          placeholder="Ir a día (1-200)"
          keyboardType="number-pad"
          value={goto}
          onChangeText={setGoto}
          onSubmitEditing={go}
          style={styles.input}
        />
        <TouchableOpacity onPress={go} style={styles.btnGo}>
          <Text style={styles.btnGoText}>Ir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1edf6', padding: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  caption: { marginBottom: 8 },
  list: { flex: 1, marginVertical: 8 },
  row: { backgroundColor: '#fff', borderRadius: 10, padding: 12 },
  rowText: { fontWeight: '600' },
  rowActive: { borderWidth: 2, borderColor: '#7a3bbd' },
  userText: { marginTop: 4, color: '#555' },
  sep: { height: 8 },
  controls: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  btn: { flex: 1, backgroundColor: '#7a3bbd', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#bfa3e6' },
  btnText: { color: '#fff', fontWeight: '700' },
  userWrap: { marginTop: 6 },
  gotoWrap: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  input: { flex: 1, backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, marginRight: 8 },
  btnGo: { backgroundColor: '#ff7be6', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  btnGoText: { color: '#fff', fontWeight: '700' },
  footer: { textAlign: 'center', marginTop: 12, fontWeight: '700', color: '#333' },
});
