"use client";

import React from 'react';
import Link from 'next/link';
import { PEO_TV_POLICY } from '@/data/peoTvPolicy';
import { PEO_EXCEL_SNAPSHOT } from '@/data/peoExcelSnapshot';
import { Tv, ArrowLeft, ArrowRight, Grid } from 'lucide-react';

export default function FTTHPeoTvPage() {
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

      </div>

      {/* 3. HERO BANNER */}
      <div className="relative bg-gradient-to-r from-purple-950 via-indigo-900 to-slate-900 text-white px-8 py-8 overflow-hidden border-b border-purple-800/40">
        <div className="max-w-5xl mx-auto space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-400/20 text-purple-300 border border-purple-300/30">
              FTTH IPTV Platform
            </span>
            <span className="text-xs text-purple-200">PEO TV plans, pricing, channels and features</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/20 border border-purple-400/40">
              <Tv className="w-6 h-6 text-purple-300" />
            </div>
            <span>FTTH PEO TV Packages & Charges</span>
          </h1>

          <p className="text-xs text-white/90 max-w-2xl font-medium leading-relaxed">FTTH PEO TV connection charges, additional services, packages, channel offers and policies.</p>
        </div>
      </div>

      {/* 4. MAIN CONTENT */}
      <div className="flex-1 p-6 md:p-8 space-y-6">
        <div className="max-w-5xl mx-auto space-y-6">

          {/* PEO TV package-rental source reference is distinct from connection charges and taxes. */}
          <section className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-sm space-y-4" aria-label="PEO TV Knowledge Hub packages and monthly reference rentals">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-700">PEO TV Packages &amp; Charges · Knowledge Hub Reference</p>
                <h2 className="mt-1 text-xl font-black text-slate-900">Monthly Package Rental Reference</h2>
                <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-600">These 12 monthly rental figures are recorded in the Knowledge Hub PEO TV package catalogue. Package rentals are separate from connection charges. Tax inclusion, active availability and effective dates have not been independently confirmed; verify against approved tariffs before customer use.</p>
              </div>
              <Link href="/knowledge-hub/agent-toolkit/peo-tv-guide" className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-xs font-black text-white hover:bg-indigo-800">Browse Channels &amp; Packages <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[570px] text-left text-xs">
                <thead className="bg-indigo-50 text-indigo-950">
                  <tr><th className="p-3">Package</th><th className="p-3 text-right">KH Monthly Rental</th><th className="p-3 text-right">SD Channels (Matrix)</th><th className="p-3 text-right">HD Channels (Matrix)</th></tr>
                </thead>
                <tbody>{PEO_EXCEL_SNAPSHOT.packages.map(p => (
                  <tr key={p.id} className="border-t border-slate-100 text-slate-800">
                    <td className="p-3 font-semibold">{p.name}</td>
                    <td className="p-3 text-right font-black">{p.rentalLkr == null ? 'Not stated' : 'Rs. ' + p.rentalLkr.toLocaleString('en-LK')}</td>
                    <td className="p-3 text-right">{p.sd || 'N/A'}</td>
                    <td className="p-3 text-right">{p.hd || 'N/A'}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-medium text-amber-800">Source: Smart Knowledge Hub PEO TV catalogue · current commercial pricing unverified · tax treatment unknown.</span>
              <Link href="/knowledge-hub/agent-toolkit/peo-tv-guide" className="font-bold text-indigo-700 underline underline-offset-2">See complete channel availability, source prices and PEO TV Guide</Link>
            </div>
          </section>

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

          <div className="pt-2">
            <Link href="/knowledge-hub/ftth" className="text-xs font-bold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to FTTH Services
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}

