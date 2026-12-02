"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { PEO_TV_POLICY } from '@/data/peoTvPolicy';
import {
  Tv,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Wrench,
  ShieldCheck,
  Zap,
  Home,
  FileText,
  Users,
  Grid,
  ChevronDown,
  Monitor,
  Radio,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

export default function FTTHPeoTvPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const ttStbHardware = `SERVICE: PEO TV on FTTH
FAULT: STB Hardware Defect / Continual Red LED Boot Loop
ONT CONFIG: LAN 4 bound to VLAN 30. IGMP Snooping enabled.
PRE-CHECKS: Verified HDMI cable and STB 12V DC power adapter. STB fails to boot to SLT PEO TV home screen.
RULE: RULE_STB_ONT_ROUTER_FAULTY
ACTION: Dispatch Trouble Ticket to AREA-MTCE for premises visit and STB hardware replacement.`;

  const ttVlanPort4 = `SERVICE: PEO TV on FTTH
FAULT: PEO TV Network Error / CAS Error 101 (No Multicast Stream)
ONT STATUS: PON Steady Green. LAN Port 4 physical link UP.
DIAGNOSIS: ONT LAN 4 VLAN 30 tag dropped or IGMP Snooping inactive after ONT firmware update.
ACTION: Dispatch Trouble Ticket to CEN-CSC-TECH for remote VLAN 30 rebinding and IGMP multicast stream restore.`;

  const ttRemoteWarranty = `CUSTOMER INQUIRY: PEO TV Remote Controller Defective / Unresponsive
WARRANTY POLICY: 6-Month Replacement Warranty (RULE_REMOTE_CONTROLLER_WARRANTY)
ACTION TAKEN: Verified customer subscription date in I-Hub. Advised customer to visit nearest SLT Teleshop / Regional Telecom Office (RTOM) with customer NIC and defective remote for free unit replacement.`;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f4f7f9] overflow-y-auto select-none">
      
      {/* 1. TOP SHAREPOINT BAR */}
      <div className="bg-[#005a9c] text-white px-4 py-2 flex items-center justify-between text-xs shadow-xs shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/knowledge-hub" className="flex items-center gap-1.5 cursor-pointer hover:opacity-80">
            <Grid className="w-4 h-4 text-white" />
            <span className="font-bold tracking-tight text-sm">SharePoint</span>
          </Link>
          <span className="text-xs text-purple-200">| FTTH PEO TV Domain</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="hidden sm:inline text-purple-100 font-medium">SLT-Mobitel Intranet</span>
          <div className="w-7 h-7 rounded-full bg-purple-700 border border-purple-400 flex items-center justify-center font-bold text-[11px] text-white">
            GJ
          </div>
        </div>
      </div>

      {/* 2. BREADCRUMB */}
      <div className="bg-white border-b border-slate-200 px-6 py-2.5 flex items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <Link href="/knowledge-hub/ftth" className="text-[#005696] font-bold hover:underline flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to FTTH Services
          </Link>
          <span className="text-slate-300">/</span>
          <Link href="/knowledge-hub" className="hover:underline">Knowledge Hub</Link>
          <span className="text-slate-300">/</span>
          <Link href="/knowledge-hub/ftth" className="hover:underline">SLT Fibre</Link>
          <span className="text-slate-300">/</span>
          <span className="font-bold text-[#005696]">PEO TV (IPTV on Fiber)</span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/knowledge-hub/faq/ftth"
            className="px-2.5 py-1 rounded bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100 font-bold text-[11px] flex items-center gap-1 transition-colors"
          >
            <HelpCircle className="w-3 h-3 text-purple-600" />
            <span>Open FTTH FAQs</span>
          </Link>
        </div>
      </div>

      {/* 3. HERO BANNER */}
      <div className="relative bg-gradient-to-r from-purple-950 via-indigo-900 to-slate-900 text-white px-8 py-8 overflow-hidden border-b border-purple-800/40">
        <div className="max-w-5xl mx-auto space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-400/20 text-purple-300 border border-purple-300/30">
              FTTH IPTV Platform
            </span>
            <span className="text-xs text-purple-200">ONT Port 4 VLAN 30 Binding &amp; Set-Top Box Triage</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/20 border border-purple-400/40">
              <Tv className="w-6 h-6 text-purple-300" />
            </div>
            <span>FTTH PEO TV (Digital IPTV on Fiber)</span>
          </h1>

          <p className="text-xs text-purple-100/90 max-w-2xl font-medium leading-relaxed">
            Standard operating procedures for Set-Top Box hardware faults, Port 4 VLAN 30 IPTV routing, CAS smartcard authorization, and 6-month remote controller warranty policies.
          </p>
        </div>
      </div>

      {/* 4. MAIN CONTENT */}
      <div className="flex-1 p-6 md:p-8 space-y-6">
        <div className="max-w-5xl mx-auto space-y-6">

          {/* Commercial packages and policies: structured SharePoint reference, separate from technical fault SOPs */}
          <section className="space-y-5" aria-label="PEO TV packages charges and additional connections">
            <div className="rounded-2xl border border-purple-200 bg-white p-5 shadow-sm">
              <p className="text-xs uppercase tracking-widest font-black text-purple-700">FTTH PEO TV • Packages & Charges</p>
              <h2 className="mt-1 text-xl font-black text-slate-900">PEO TV Service Information</h2>
              <p className="mt-2 text-xs text-slate-600">Structured from supplied SharePoint reference. Confirm the effective fee and current package availability before providing a customer quotation.</p>
            </div>
            <div className="rounded-2xl border border-purple-200 bg-white p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-black text-slate-900">PEO TV — New Connection Charges</h3>
                <span className="rounded-full bg-purple-100 px-3 py-1 text-[10px] font-black text-purple-900">CHARGES BY CONNECTION TYPE</span>
              </div>
              <p className="text-xs text-slate-600">Select the exact Fibre / Megaline service type. Existing Fibre startup/PEO TV upgrade is Rs. 10,990 under the tariff circular; it is separate from the listed new-connection charges.</p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-xs">
                  <thead className="bg-purple-50 text-purple-950">
                    <tr>
                      <th scope="col" className="p-3">Connection / Package Type</th>
                      <th scope="col" className="p-3">Services Offered</th>
                      <th scope="col" className="p-3">Customer Premises Equipment</th>
                      <th scope="col" className="p-3 text-right">Connection Charge</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PEO_TV_POLICY.newConnectionCharges.map(item => (
                      <tr key={item.id} className="border-b border-slate-100 align-top">
                        <td className="p-3 font-bold text-slate-900">
                          {item.name}
                          {'eligiblePackages' in item && item.eligiblePackages &&
                            <p className="mt-1 font-normal text-slate-500">Eligible: {item.eligiblePackages.join(', ')}</p>}
                        </td>
                        <td className="p-3 text-slate-700">{item.services.join(' + ')}</td>
                        <td className="p-3 text-slate-700">{item.cpe.join(' + ')}</td>
                        <td className="p-3 text-right font-black text-purple-900 whitespace-nowrap">Rs. {item.amountLkr.toLocaleString('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2})}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-amber-800">Tax inclusion and current pricing must be verified before quoting a customer. Additional connections for existing Smartline customers have a separate charging policy below.</p>
            </div>
            <div className="rounded-2xl border border-sky-200 bg-white p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-black text-slate-900">PEO TV Upgrade Charges — Existing Connections</h3>
                <span className="rounded-full bg-sky-100 px-3 py-1 text-[10px] font-black text-sky-900">UPGRADE • NOT NEW CONNECTION</span>
              </div>
              {PEO_TV_POLICY.upgradeCharges.map(upgrade => (
                <div key={upgrade.id} className="rounded-xl bg-sky-50 border border-sky-100 p-4 space-y-3">
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <p className="font-black text-slate-900">{upgrade.name}</p>
                      <p className="mt-1 text-xs text-slate-600">Services: {upgrade.services.join(' + ')}</p>
                      <p className="text-xs text-slate-600">CPE: {upgrade.cpe.join(' + ')}</p>
                    </div>
                    <div className="text-2xl font-black text-blue-900">Rs. {upgrade.amountLkr.toLocaleString('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
                    <a href={upgrade.circularUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline">Circular {upgrade.circularNumber}</a>
                    <a href={upgrade.productInfoUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline">Product Info — 06 Jul 2026</a>
                  </div>
                  <p className="text-xs text-amber-900">Existing Fibre startup/PEO TV upgrade: Rs. 10,990 per the 2026 tariff circular. Rs. 10,000 is a superseded reference. Tax inclusion requires confirmation.</p>
                </div>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {label:'Existing Fibre PEO TV Startup Fee',value:`Rs. ${PEO_TV_POLICY.startupFee.amountLkr.toLocaleString('en-LK',{minimumFractionDigits:2,maximumFractionDigits:2})}`,detail:'Existing FTTH customers • Circular ' + PEO_TV_POLICY.startupFee.circularNumber},
                {label:'Commitment Period',value:`${PEO_TV_POLICY.commitment.months} Months`,detail:'One year per supplied policy'},
                {label:'Early Termination',value:`Rs. ${PEO_TV_POLICY.earlyTermination.amountLkr.toLocaleString('en-LK')}`,detail:'Per additional package — verify exact applicability'},
              ].map(item=>(
                <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{item.label}</p>
                  <p className="mt-2 text-2xl font-black text-purple-900">{item.value}</p>
                  <p className="mt-1 text-xs text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-purple-200 bg-white p-5 space-y-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">Optional HD & Channel Add-ons</h3>
                <p className="text-xs text-slate-500">Charges below are source-listed amounts; additional taxes may apply.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl bg-purple-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <strong className="text-sm text-purple-900">Additional HD Pack ({PEO_TV_POLICY.additionalHdPack.channels} channels)</strong>
                    <span className="font-black text-purple-900">Rs. {PEO_TV_POLICY.additionalHdPack.monthlyRentalLkr}/mo</span>
                  </div>
                  <ul className="mt-3 space-y-1 text-xs text-slate-700">
                    {PEO_TV_POLICY.additionalHdPack.channelsListed.map(ch=><li key={ch.number}>{ch.name} — CH {ch.number}</li>)}
                  </ul>
                  <a className="mt-3 inline-block text-xs text-blue-700 underline" href={PEO_TV_POLICY.additionalHdPack.referenceUrl} target="_blank" rel="noopener noreferrer">HD Channel SharePoint reference</a>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 space-y-3">
                  <div className="flex justify-between gap-3"><strong className="text-sm">Star Sports HD Bouquet</strong><span className="font-black text-slate-800">Rs. {PEO_TV_POLICY.starSports.monthlyRentalLkr}</span></div>
                  <p className="text-xs text-slate-600">Channels {PEO_TV_POLICY.starSports.channels.join(', ')} — confirm current lineup.</p>
                  <h4 className="text-xs font-bold text-slate-800">HD A-la-carte channel charges</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {PEO_TV_POLICY.aLaCarte.map(item=><div key={item.channel} className="rounded-lg border bg-white p-2">CH {item.channel} — Rs. {item.amountLkr}</div>)}
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900">
                <strong>Siyatha TV HD — CH {PEO_TV_POLICY.siyathaHd.channel}</strong>: Free for {PEO_TV_POLICY.siyathaHd.freeFor}. Not included in the optional HD pack.
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                <strong>OLD / Ended Promotion (30 Sep 2021):</strong> Free HBO HD and KBS World offer ended. Historical channels: {PEO_TV_POLICY.endedPromotion.channels.map(ch=>`${ch.name} (CH ${ch.number})`).join(', ')}. Do not quote as current free channels.
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <h3 className="text-lg font-black text-slate-900">Additional PEO TV Connections — Smartline</h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-blue-50 p-3"><p className="text-xs text-blue-700">Maximum connections</p><strong className="text-xl">{PEO_TV_POLICY.additionalConnections.maximumTotalIncludingPrimary}</strong><p className="text-xs">1 primary + 2 additional</p></div>
                <div className="rounded-xl bg-blue-50 p-3"><p className="text-xs text-blue-700">Per additional connection</p><strong className="text-xl">Rs. {PEO_TV_POLICY.additionalConnections.standardOneTimeLkr.toLocaleString('en-LK')}</strong><p className="text-xs">Standard fee (01 Nov 2022)</p></div>
                <div className="rounded-xl bg-blue-50 p-3"><p className="text-xs text-blue-700">Monthly rental discounts</p><strong className="text-xl">15% / 30%</strong><p className="text-xs">Depends on package tier</p></div>
              </div>
              {PEO_TV_POLICY.additionalConnectionDiscounts.map(group=>(
                <div key={group.discountPercent} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                  <strong className="text-slate-900">{group.discountPercent}% off standard monthly rental</strong>
                  <p className="mt-1 text-slate-600">{group.packages.join(' • ')}</p>
                </div>
              ))}
              <div className="space-y-2 text-xs text-slate-700">
                <p><strong>CRM service names:</strong> Primary: {PEO_TV_POLICY.additionalConnections.primaryId}; additional: {PEO_TV_POLICY.additionalConnections.secondaryIds.join(' and ')}</p>
                <p>For two Smartline voice numbers, use the primary telephone number to create additional services.</p>
                <p>On deletion, remove secondary PEO TV services first. Staff PEO TV packages cannot be provisioned as additional connections. Peo Uthayam is not available via Smartline.</p>
                <p>VOD and extra subscribed channels incur separate charges; government taxes may apply.</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900"><strong>OLD promotion:</strong> Regional Rs. 3,000 connection promotional rate is struck through in source; do not use as a current rate.</div>
              <a href={PEO_TV_POLICY.packageCatalogUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-700 underline">Official PEO TV package rental list</a>
            </div>
          </section>

          {/* Historical installment offer — expired on 6 July 2026. */}
          <section className="rounded-2xl border border-amber-300 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black text-slate-900">PEO TV Installment Plan</h2>
                <p className="text-xs text-slate-500">Reference: {PEO_TV_POLICY.installmentOffer.id}</p>
              </div>
              <span className="rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-black text-amber-900">OLD / EXPIRED • 06 JUL 2026</span>
            </div>
            <div className="rounded-xl bg-amber-50 p-3 text-xs font-semibold text-amber-950">
              This offer expired on 06 July 2026. Do not advertise the installment option as currently available without an approved renewal.
              The Rs. 6,990 offer is distinct from the Rs. 10,990 existing-connection upgrade tariff.
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {PEO_TV_POLICY.installmentOffer.options.map((item,index)=>(
                <div key={index} className="rounded-xl border border-slate-200 p-4 space-y-2">
                  <p className="text-xs font-black text-slate-900">{item.medium} — {item.offer}</p>
                  <p className="text-2xl font-black text-purple-900">Rs. {item.amountPerInstallmentLkr.toLocaleString('en-LK')} × {item.installments}</p>
                  <p className="text-xs text-slate-500">Original total: Rs. {item.existingPriceLkr.toLocaleString('en-LK')}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600">Eligibility: Existing FTTH and Copper customers. Conditions applied under the previous offer.</p>
            <div className="flex flex-wrap gap-4 text-xs">
              <a href={PEO_TV_POLICY.installmentOffer.circularUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline">Installment Circular</a>
              <a href={PEO_TV_POLICY.installmentOffer.productInfoUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline">Product Information</a>
            </div>
          </section>

          {/* Consumer service functions, app onboarding and commercial conditions. */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5">
            <div>
              <h2 className="text-lg font-black text-slate-900">PEO TV Features & TV App</h2>
              <p className="mt-1 text-xs text-slate-600">Features depend on the subscribed package and channel rights.</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex flex-wrap justify-between gap-3">
                <div><h3 className="text-sm font-black text-emerald-900">{PEO_TV_POLICY.peoTvApp.name}</h3>
                  <p className="mt-1 text-xs text-emerald-900">For existing FTTH and 4G LTE customers</p></div>
                <div className="text-right"><div className="text-xl font-black text-emerald-900">Rs. 0</div>
                  <div className="text-xs text-emerald-900">App startup fee (source reference)</div></div>
              </div>
              <p className="mt-2 text-xs text-emerald-950">Zero startup applies to this TV App offer only, not to standard STB/new physical PEO TV installation. Confirm current offer validity.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PEO_TV_POLICY.serviceFeatures.map(item=>(
                <div key={item.name} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <h3 className="text-sm font-bold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {label:'Downgrade Fee',value:`Rs. ${PEO_TV_POLICY.additionalTerms.downgradeFeeLkr.toLocaleString('en-LK')}`},
                {label:'Package Upgrade',value:'Free of Charge'},
                {label:'TSTV Rental',value:'Free'},
                {label:'Tax Rate Reference',value:`${PEO_TV_POLICY.additionalTerms.peoTvTaxReferencePercent}% (2024)`}
              ].map(item=>(
                <div key={item.label} className="rounded-lg border border-slate-200 p-3">
                  <p className="text-[11px] text-slate-500">{item.label}</p>
                  <p className="mt-1 font-black text-slate-900">{item.value}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-amber-900">The 42.02% PEO TV tax figure is dated 01 Jan 2024 and has not been confirmed as the current rate. Early termination Rs. 2,500 and 12-month commitment are source-listed policy references; verify current applicability.</p>
            <a href={PEO_TV_POLICY.additionalTerms.taxReferenceUrl} target="_blank" rel="noopener noreferrer" className="inline-block text-xs font-bold text-blue-700 underline">SharePoint Taxes & Levies Reference</a>
          </section>

          {/* Triage Rule Banner */}
          <div className="bg-white rounded-2xl border border-purple-200 p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                Mandatory Port Configuration
              </span>
              <h3 className="text-base font-black text-slate-900">
                Rule: ONT LAN Port 4 Dedicated VLAN 30 Binding
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                PEO TV STB must always be plugged directly into <b>ONT LAN Port 4</b>. Connecting to Ports 1, 2, or 3 will cause network failure. <b>IGMP Snooping</b> must remain enabled to prevent Wi-Fi network packet flooding.
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">Hardware Replacement</span>
              <span className="px-3 py-1 rounded-lg bg-purple-600 text-white font-mono font-black text-xs inline-block mt-0.5">
                AREA-MTCE / Teleshop
              </span>
            </div>
          </div>

          {/* 3 Core Scenarios Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Card 1: STB Hardware Fault */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-2xs flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold">
                  1
                </div>
                <h4 className="font-black text-sm text-slate-900">STB Hardware Defect (Boot Loop)</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  STB power LED stuck on Red, constant rebooting, or no HDMI output signal to TV.<br/>
                  1. Check 12V adapter and power socket.<br/>
                  2. Try power cycle (30 seconds OFF).<br/>
                  3. If persistent, dispatch TT to <b>AREA-MTCE</b> for unit swap.
                </p>
              </div>
              <button
                onClick={() => copyToClipboard(ttStbHardware, 'tt-stb')}
                className="w-full py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-900 font-bold text-xs rounded-lg border border-purple-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                {copiedId === 'tt-stb' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-purple-700" />}
                <span>{copiedId === 'tt-stb' ? 'Copied TT!' : 'Copy STB Fault TT'}</span>
              </button>
            </div>

            {/* Card 2: VLAN 30 / Network Error */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-2xs flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center font-bold">
                  2
                </div>
                <h4 className="font-black text-sm text-slate-900">VLAN 30 / CAS Error 101</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Screen displays "Connecting to Server" or CAS Error 101/102.<br/>
                  1. Confirm Ethernet cable is plugged into <b>LAN 4</b> on ONT.<br/>
                  2. Check ONT Port 4 LED status (flashing amber/green).<br/>
                  3. Escalate to <b>CEN-CSC-TECH</b> for VLAN 30 rebinding.
                </p>
              </div>
              <button
                onClick={() => copyToClipboard(ttVlanPort4, 'tt-vlan')}
                className="w-full py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 font-bold text-xs rounded-lg border border-indigo-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                {copiedId === 'tt-vlan' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-indigo-700" />}
                <span>{copiedId === 'tt-vlan' ? 'Copied TT!' : 'Copy VLAN 30 TT'}</span>
              </button>
            </div>

            {/* Card 3: Remote Controller Warranty */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-2xs flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  3
                </div>
                <h4 className="font-black text-sm text-slate-900">Remote Controller 6-Month Warranty</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Remote controller buttons unresponsive or battery compartment damaged.<br/>
                  <b>Policy:</b> 6-month free replacement warranty.<br/>
                  Advise subscriber to visit nearest <b>SLT Teleshop / RTOM</b> with NIC and faulty remote controller.
                </p>
              </div>
              <button
                onClick={() => copyToClipboard(ttRemoteWarranty, 'tt-remote')}
                className="w-full py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs rounded-lg border border-amber-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                {copiedId === 'tt-remote' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-amber-700" />}
                <span>{copiedId === 'tt-remote' ? 'Copied Guidance!' : 'Copy Teleshop Guidance'}</span>
              </button>
            </div>

          </div>

          {/* Standard Trouble Ticket Template Display */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-sm space-y-3 text-white">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="font-mono text-xs font-bold text-purple-300">
                Standard C-Log Trouble Ticket: FTTH PEO TV (STB Hardware Failure)
              </span>
              <button
                onClick={() => copyToClipboard(ttStbHardware, 'tt-full')}
                className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white text-xs rounded-lg font-bold flex items-center gap-1.5 transition-colors"
              >
                {copiedId === 'tt-full' ? <Check className="w-3 h-3 text-white" /> : <Copy className="w-3 h-3" />}
                <span>{copiedId === 'tt-full' ? 'Copied!' : 'Copy Full TT'}</span>
              </button>
            </div>
            <pre className="text-lime-300 font-mono text-xs leading-relaxed whitespace-pre-wrap">
              {ttStbHardware}
            </pre>
          </div>

          {/* Bottom navigation */}
          <div className="flex items-center justify-between pt-2">
            <Link
              href="/knowledge-hub/ftth"
              className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to FTTH Domains</span>
            </Link>

            <Link
              href="/knowledge-hub/faq/ftth"
              className="px-4 py-2 rounded-xl bg-[#005696] hover:bg-[#004780] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <span>View Official FTTH FAQs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}

