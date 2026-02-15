import React from 'react';
import { Document, Page, Text, View, StyleSheet, renderToBuffer } from '@react-pdf/renderer';
import type { BrandProfile } from '@/types/brand';
import { formatNumber, formatDate } from '@/lib/export/pdf';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#1a1a1a',
  },
  header: {
    marginBottom: 24,
    borderBottom: '2px solid #7c3aed',
    paddingBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  badge: {
    backgroundColor: '#7c3aed',
    color: '#ffffff',
    padding: '3 8',
    borderRadius: 4,
    fontSize: 9,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  kpiRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  kpiCard: {
    width: '30%',
    backgroundColor: '#f9fafb',
    borderRadius: 6,
    padding: 12,
    textAlign: 'center',
  },
  kpiValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 4,
  },
  kpiLabel: {
    fontSize: 8,
    color: '#6b7280',
    textTransform: 'uppercase',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    borderBottom: '1px solid #e5e7eb',
    paddingBottom: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottom: '1px solid #f3f4f6',
  },
  label: {
    color: '#6b7280',
    fontSize: 9,
  },
  value: {
    fontWeight: 'bold',
    fontSize: 9,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    padding: 6,
    borderRadius: 4,
    marginBottom: 4,
  },
  tableRow: {
    flexDirection: 'row',
    padding: 6,
    borderBottom: '1px solid #f3f4f6',
  },
  tableCell: {
    flex: 1,
    fontSize: 9,
  },
  tableCellBold: {
    flex: 1,
    fontSize: 9,
    fontWeight: 'bold',
  },
  disclaimer: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 4,
    fontSize: 7,
    color: '#9ca3af',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 8,
    color: '#9ca3af',
  },
});

function BrandPdfDocument({ data }: { data: BrandProfile }) {
  const { brand, metrics, top_creators, top_posts } = data;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>{brand.brand_name}</Text>
          <Text style={styles.subtitle}>Brand Analytics Report</Text>
          <Text style={styles.badge}>{brand.category.toUpperCase()}</Text>
        </View>

        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{formatNumber(metrics.mentions_7d)}</Text>
            <Text style={styles.kpiLabel}>Mentions (7d)</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{formatNumber(metrics.unique_creators_7d)}</Text>
            <Text style={styles.kpiLabel}>Unique Creators</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{metrics.engagement_weighted_score_7d.toFixed(1)}</Text>
            <Text style={styles.kpiLabel}>Engagement Score</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mention Trends</Text>
          <View style={styles.row}>
            <Text style={styles.label}>7 Days</Text>
            <Text style={styles.value}>{formatNumber(metrics.mentions_7d)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>14 Days</Text>
            <Text style={styles.value}>{formatNumber(metrics.mentions_14d)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>30 Days</Text>
            <Text style={styles.value}>{formatNumber(metrics.mentions_30d)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Rising Score</Text>
            <Text style={styles.value}>{metrics.rising_score_7d.toFixed(1)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Creators</Text>
          <View style={styles.tableHeader}>
            <Text style={styles.tableCellBold}>Creator</Text>
            <Text style={styles.tableCellBold}>Mentions</Text>
            <Text style={styles.tableCellBold}>Avg Engagement</Text>
          </View>
          {top_creators.slice(0, 10).map((creator) => (
            <View key={creator.username} style={styles.tableRow}>
              <Text style={styles.tableCell}>@{creator.username}</Text>
              <Text style={styles.tableCell}>{creator.mentions_count}</Text>
              <Text style={styles.tableCell}>{creator.avg_engagement.toFixed(1)}%</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Posts</Text>
          {top_posts.slice(0, 6).map((post) => (
            <View key={post.post_id} style={styles.row}>
              <Text style={styles.label}>@{post.username}</Text>
              <Text style={styles.value}>
                {formatNumber(post.likes)} likes | {formatDate(post.timestamp)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.disclaimer}>
          <Text>
            Disclaimer: This report is generated by Infzpop using publicly available data.
            Brand mentions are extracted from caption @mentions and #hashtag mappings.
            Data may not represent all brand activity.
          </Text>
        </View>

        <Text style={styles.footer}>
          Generated by Infzpop | {formatDate(new Date().toISOString())}
        </Text>
      </Page>
    </Document>
  );
}

export async function renderBrandPdf(data: BrandProfile): Promise<Buffer> {
  return renderToBuffer(<BrandPdfDocument data={data} />);
}
