import React from 'react';
import { Document, Page, Text, View, StyleSheet, renderToBuffer } from '@react-pdf/renderer';
import type { InfluencerCacheEntry } from '@/types/influencer';
import { formatNumber, formatPercentage, formatDate } from '@/lib/export/pdf';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    marginBottom: 24,
    borderBottom: '2px solid #7c3aed',
    paddingBottom: 16,
  },
  headerInfo: {
    flex: 1,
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
    width: '23%',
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
  postGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  postCard: {
    width: '30%',
    backgroundColor: '#f9fafb',
    borderRadius: 4,
    padding: 8,
    marginBottom: 8,
  },
  postStats: {
    fontSize: 8,
    color: '#6b7280',
    marginTop: 4,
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

function ProfilePdfDocument({ data }: { data: InfluencerCacheEntry }) {
  const { profile, metrics, recent_posts, last_updated_at } = data;
  const gradeColor = {
    S: '#7c3aed',
    A: '#2563eb',
    B: '#16a34a',
    C: '#6b7280',
  }[metrics.fit_grade];

  return (
    <Document>
      {/* Page 1: Overview */}
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.headerInfo}>
            <Text style={styles.title}>{profile.full_name}</Text>
            <Text style={styles.subtitle}>@{profile.username}</Text>
            <Text style={styles.subtitle}>{profile.bio}</Text>
            <Text style={styles.badge}>{profile.category.toUpperCase()}</Text>
          </View>
        </View>

        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{formatNumber(profile.followers)}</Text>
            <Text style={styles.kpiLabel}>Followers</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{formatPercentage(metrics.er_by_followers)}</Text>
            <Text style={styles.kpiLabel}>Engagement Rate</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={{ ...styles.kpiValue, color: gradeColor }}>
              {metrics.fit_grade} ({(metrics.fit_score * 100).toFixed(0)})
            </Text>
            <Text style={styles.kpiLabel}>Fit Score</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>
              {metrics.growth_rate_30d > 0 ? '+' : ''}{(metrics.growth_rate_30d * 100).toFixed(1)}%
            </Text>
            <Text style={styles.kpiLabel}>Growth 30d</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Engagement Details</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Average Likes</Text>
            <Text style={styles.value}>{formatNumber(metrics.avg_likes)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Average Comments</Text>
            <Text style={styles.value}>{formatNumber(metrics.avg_comments)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Posts Count</Text>
            <Text style={styles.value}>{formatNumber(profile.posts_count)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Following</Text>
            <Text style={styles.value}>{formatNumber(profile.following)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Sponsored Ratio</Text>
            <Text style={styles.value}>{(metrics.sponsored_ratio * 100).toFixed(0)}%</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Risk Flags</Text>
            <Text style={styles.value}>
              {metrics.risk_flags.length > 0 ? metrics.risk_flags.join(', ') : 'None'}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Posts (Top 6)</Text>
          <View style={styles.postGrid}>
            {recent_posts.slice(0, 6).map((post) => (
              <View key={post.id} style={styles.postCard}>
                <Text style={{ fontSize: 8, fontWeight: 'bold' }}>
                  {post.shortcode}
                </Text>
                <Text style={styles.postStats}>
                  {formatNumber(post.likes)} likes | {formatNumber(post.comments)} comments
                </Text>
                <Text style={styles.postStats}>
                  {formatDate(post.timestamp)}
                  {post.is_sponsored ? ' | Sponsored' : ''}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.disclaimer}>
          <Text>
            Disclaimer: This report is generated by Infzpop using publicly available data.
            Metrics are estimates based on available information and may not reflect exact values.
            Data sourced from Instagram public profiles. Last updated: {formatDate(last_updated_at)}.
          </Text>
        </View>

        <Text style={styles.footer}>
          Generated by Infzpop | {formatDate(new Date().toISOString())}
        </Text>
      </Page>
    </Document>
  );
}

export async function renderProfilePdf(data: InfluencerCacheEntry): Promise<Buffer> {
  return renderToBuffer(<ProfilePdfDocument data={data} />);
}
