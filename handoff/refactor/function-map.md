# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,886、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24505 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32590 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31601 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25922 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5660 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24249 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33482 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27371 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29404 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14588 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36324 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17951 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26581 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23334 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9596 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20640 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34619 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22327 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21412 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18174 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23126 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12029 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31199 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27743 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18738 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34316 | 146 | tools | 0480-tools-1.js |
| revShells | 17430 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17694 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4989 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15292 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12198 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29641 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11338 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27924 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8712 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28037 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31473 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13340 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38513 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5589 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5589 | 3 | 2 | commit, commitWork |
| skinTip | 38578 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5589 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12687 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13340 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37216 | 1 | 2 | clearHistImport, importHistory |
| S | 885 | 81 | 1 | openSettings |
| NF | 949 | 46 | 1 | applyNumFmt |
| commaMode | 949 | 30 | 1 | applyNumFmt |
| engineReady | 3551 | 11 | 1 | startEngine |
| ansNos | 1683 | 10 | 1 | setAnsNos |
| PRO | 1228 | 6 | 1 | proChanged |
| keysFolded | 2387 | 6 | 1 | foldKeys |
| rpnKeys | 2298 | 5 | 1 | buildKeypad |
| dualKeys | 2343 | 5 | 1 | applyDualKeys |
| histTouching | 1866 | 4 | 1 | histTouchEnd |
| digitsSeen | 28826 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36730 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5589 | 2 | 1 | commitWork |
| flashTimer | 5954 | 2 | 1 | flashRecorded |
| iRad | 15698 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 582 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 814 | 1 | — | 0040-settings.js |
| clampText | 815 | 1 | — | 0040-settings.js |
| textFactor | 816 | 1 | — | 0040-settings.js |
| textScale | 817 | 1 | — | 0040-settings.js |
| histScale | 818 | 1 | — | 0040-settings.js |
| wrapMode | 826 | 1 | — | 0040-settings.js |
| wrapChars | 827 | 1 | — | 0040-settings.js |
| applyWrap | 828 | 5 | — | 0040-settings.js |
| applyTextSize | 837 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 853 | 5 | refitT | 0040-settings.js |
| setTextFactor | 860 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 931 | 4 | — | 0050-number-format.js |
| localeFormat | 938 | 11 | — | 0050-number-format.js |
| groupLike | 956 | 14 | — | 0050-number-format.js |
| applyNumFmt | 971 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1003 | 14 | — | 0050-number-format.js |
| isDigit | 1017 | 1 | — | 0050-number-format.js |
| ungroupDots | 1023 | 5 | — | 0050-number-format.js |
| unApart | 1031 | 1 | — | 0050-number-format.js |
| toInternal | 1032 | 12 | — | 0050-number-format.js |
| basedPoint | 1045 | 1 | — | 0050-number-format.js |
| toDisplay | 1050 | 1 | — | 0050-number-format.js |
| answerDisplay | 1052 | 1 | — | 0050-number-format.js |
| withSigns | 1053 | 7 | — | 0050-number-format.js |
| displayed | 1060 | 8 | — | 0050-number-format.js |
| mathSource | 1085 | 13 | — | 0050-number-format.js |
| commaMath | 1099 | 17 | — | 0050-number-format.js |
| decSign | 1117 | 1 | — | 0050-number-format.js |
| digitSpaces | 1129 | 27 | — | 0050-number-format.js |
| groupedRun | 1159 | 11 | — | 0050-number-format.js |
| barsProblem | 1173 | 5 | — | 0050-number-format.js |
| formatProblem | 1179 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1229 | 8 | — | 0060-pro.js |
| proOffered | 1237 | 1 | — | 0060-pro.js |
| hasPro | 1238 | 1 | — | 0060-pro.js |
| proGate | 1309 | 6 | — | 0060-pro.js |
| maxPrecision | 1315 | 1 | — | 0060-pro.js |
| try3dLeft | 1325 | 4 | — | 0060-pro.js |
| can3d | 1329 | 1 | — | 0060-pro.js |
| may3d | 1331 | 1 | — | 0060-pro.js |
| open3dOk | 1333 | 6 | — | 0060-pro.js |
| startTry3d | 1339 | 6 | — | 0060-pro.js |
| endTry3d | 1346 | 7 | — | 0060-pro.js |
| showTry3d | 1353 | 1 | — | 0060-pro.js |
| trycadLeft | 1358 | 1 | — | 0060-pro.js |
| trycadMark | 1362 | 1 | — | 0060-pro.js |
| trycadWasOn | 1363 | 1 | — | 0060-pro.js |
| cadOk | 1364 | 12 | — | 0060-pro.js |
| endTrycad | 1376 | 6 | — | 0060-pro.js |
| left3d | 1384 | 6 | — | 0060-pro.js |
| reviewApi | 1414 | 4 | — | 0060-pro.js |
| reviewRec | 1418 | 1 | — | 0060-pro.js |
| installTime | 1426 | 6 | — | 0060-pro.js |
| reviewWhy | 1433 | 22 | — | 0060-pro.js |
| reviewMoment | 1456 | 6 | — | 0060-pro.js |
| askReview | 1462 | 6 | — | 0060-pro.js |
| reviewNote | 1468 | 1 | — | 0060-pro.js |
| noteUse | 1474 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1479 | 9 | — | 0060-pro.js |
| reviewDone | 1489 | 7 | — | 0060-pro.js |
| decimalsOnly | 1503 | 1 | — | 0060-pro.js |
| optsFor | 1504 | 4 | — | 0060-pro.js |
| addNotes | 1511 | 4 | — | 0060-pro.js |
| exactBeside | 1518 | 4 | — | 0060-pro.js |
| plainerForms | 1522 | 18 | — | 0060-pro.js |
| engineOpts | 1540 | 7 | — | 0060-pro.js |
| timeLimit | 1570 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1588 | 14 | — | 0070-history.js |
| histLineCheck | 1630 | 16 | — | 0070-history.js |
| validAnsNo | 1646 | 1 | — | 0070-history.js |
| histNoOf | 1664 | 1 | — | 0070-history.js |
| numberLines | 1667 | 6 | histNo | 0070-history.js |
| ansSkip | 1682 | 1 | — | 0070-history.js |
| setAnsNos | 1691 | 4 | ansNos | 0070-history.js |
| ansOf | 1697 | 13 | — | 0070-history.js |
| ansFollowHistory | 1712 | 9 | — | 0070-history.js |
| ansOfNow | 1722 | 7 | — | 0070-history.js |
| keepAsAns | 1731 | 15 | — | 0070-history.js |
| ansAgain | 1746 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1769 | 6 | — | 0070-history.js |
| ansNowAt | 1776 | 6 | — | 0070-history.js |
| toAsk | 1797 | 1 | — | 0070-history.js |
| askUses | 1798 | 16 | — | 0070-history.js |
| saveHistoryNow | 1815 | 1 | — | 0070-history.js |
| trimHistory | 1818 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1877 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1883 | 1 | — | 0080-elements-1.js |
| histUser | 1884 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1885 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1911 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1926 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1937 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1959 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1965 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1984 | 1 | — | 0080-elements-1.js |
| pinchApply | 1987 | 9 | — | 0080-elements-1.js |
| freezeLong | 2000 | 9 | — | 0080-elements-1.js |
| thawLong | 2009 | 1 | — | 0080-elements-1.js |
| bindPinch | 2010 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2120 | 1 | — | 0080-elements-1.js |
| makeKey | 2159 | 46 | — | 0080-elements-1.js |
| bindPress | 2208 | 25 | — | 0080-elements-1.js |
| openVarPop | 2236 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2248 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2254 | 1 | — | 0080-elements-1.js |
| symPage | 2258 | 23 | — | 0080-elements-1.js |
| symFields | 2282 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2299 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2345 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2368 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2369 | 12 | — | 0080-elements-1.js |
| foldKeys | 2388 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2404 | 35 | — | 0080-elements-1.js |
| setPage | 2439 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2452 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2465 | 9 | — | 0080-elements-1.js |
| progOn | 2485 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2486 | 4 | — | 0080-elements-1.js |
| progType | 2491 | 7 | — | 0080-elements-1.js |
| progInt | 2499 | 5 | — | 0080-elements-1.js |
| progParts | 2504 | 11 | — | 0080-elements-1.js |
| progBand | 2516 | 10 | progEl | 0080-elements-1.js |
| progSave | 2526 | 1 | — | 0080-elements-1.js |
| rpnClean | 2542 | 10 | — | 0080-elements-1.js |
| rpnItem | 2553 | 8 | — | 0080-elements-1.js |
| rpnLine | 2562 | 1 | — | 0080-elements-1.js |
| rpnFill | 2564 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2571 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2578 | 1 | — | 0080-elements-1.js |
| rpnSave | 2580 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2581 | 1 | — | 0080-elements-1.js |
| rpnKey | 2585 | 7 | — | 0080-elements-1.js |
| rpnArg | 2595 | 14 | — | 0080-elements-1.js |
| rpnWork | 2612 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2622 | 1 | — | 0080-elements-1.js |
| rpnTake | 2623 | 16 | — | 0080-elements-1.js |
| rpnOp | 2639 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2664 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2675 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2686 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2692 | 7 | — | 0080-elements-1.js |
| rpnShown | 2703 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2716 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2745 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2748 | 6 | — | 0080-elements-1.js |
| progRefresh | 2755 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2760 | 37 | — | 0080-elements-1.js |
| offerUndo | 2806 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2811 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2829 | 6 | — | 0080-elements-1.js |
| nfOpts | 2839 | 1 | — | 0080-elements-1.js |
| tgt | 2843 | 1 | — | 0080-elements-1.js |
| boxed | 2843 | 1 | — | 0080-elements-1.js |
| targetChanged | 2846 | 1 | — | 0080-elements-1.js |
| boxSelected | 2848 | 1 | — | 0080-elements-1.js |
| insert | 2851 | 34 | — | 0080-elements-1.js |
| naturalKey | 2890 | 17 | — | 0080-elements-1.js |
| naturalMove | 2909 | 11 | — | 0080-elements-1.js |
| mlOn | 2928 | 1 | — | 0080-elements-1.js |
| mlSetup | 2939 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2970 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2972 | 1 | — | 0080-elements-1.js |
| mlFromField | 2976 | 22 | — | 0080-elements-1.js |
| mlPlain | 2998 | 5 | — | 0080-elements-1.js |
| mlChanged | 3005 | 9 | — | 0080-elements-1.js |
| mlText | 3014 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3015 | 2 | — | 0080-elements-1.js |
| mlWords | 3018 | 5 | — | 0080-elements-1.js |
| mlInsert | 3024 | 14 | — | 0080-elements-1.js |
| mlAction | 3039 | 8 | — | 0080-elements-1.js |
| action | 3047 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3137 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3256 | 14 | — | 0080-elements-1.js |
| autosize | 3270 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3292 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3299 | 15 | — | 0080-elements-1.js |
| revealX | 3314 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3337 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3372 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3373 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3409 | 1 | — | 0086-key-modes.js |
| kmParen | 3411 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3417 | 5 | — | 0086-key-modes.js |
| kmBuild | 3422 | 12 | — | 0086-key-modes.js |
| kmTitle | 3434 | 1 | — | 0086-key-modes.js |
| kmChoose | 3435 | 5 | — | 0086-key-modes.js |
| kmSet | 3440 | 4 | — | 0086-key-modes.js |
| kmSync | 3445 | 22 | — | 0086-key-modes.js |
| kmLeave | 3468 | 1 | — | 0086-key-modes.js |
| focusExpr | 3469 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3483 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3502 | 9 | — | 0090-elements-2.js |
| givenExpr | 3518 | 23 | — | 0090-elements-2.js |
| normalizeField | 3541 | 7 | — | 0090-elements-2.js |
| noteField | 3558 | 9 | — | 0090-elements-2.js |
| stepField | 3567 | 13 | — | 0090-elements-2.js |
| syncTyping | 3582 | 1 | — | 0090-elements-2.js |
| exprChanged | 3583 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3604 | 1 | — | 0090-elements-2.js |
| asRead | 3605 | 1 | — | 0090-elements-2.js |
| treeProblem | 3607 | 23 | — | 0090-elements-2.js |
| isOpen | 3631 | 1 | — | 0090-elements-2.js |
| updateMathView | 3635 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3668 | 9 | — | 0090-elements-2.js |
| mathMarks | 3680 | 9 | — | 0090-elements-2.js |
| naturalSource | 3693 | 8 | — | 0090-elements-2.js |
| revealAt | 3701 | 10 | — | 0090-elements-2.js |
| revealIn | 3712 | 5 | — | 0090-elements-2.js |
| inputNotes | 3762 | 72 | — | 0090-elements-2.js |
| withNotes | 3836 | 10 | — | 0090-elements-2.js |
| previewFor | 3848 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3873 | 9 | — | 0090-elements-2.js |
| previewRefs | 3885 | 9 | — | 0090-elements-2.js |
| runPreview | 3894 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3932 | 17 | — | 0090-elements-2.js |
| resultOf | 3951 | 1 | — | 0090-elements-2.js |
| shownText | 3952 | 6 | — | 0090-elements-2.js |
| displayResult | 3958 | 7 | — | 0090-elements-2.js |
| copyResultText | 3967 | 5 | — | 0090-elements-2.js |
| latexOf | 3975 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4009 | 20 | — | 0090-elements-2.js |
| ungroupText | 4031 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4037 | 4 | — | 0090-elements-2.js |
| resultText | 4041 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4052 | 40 | — | 0090-elements-2.js |
| supText | 4105 | 1 | — | 0090-elements-2.js |
| topApprox | 4107 | 13 | — | 0090-elements-2.js |
| answerWords | 4123 | 6 | — | 0090-elements-2.js |
| resultLines | 4130 | 7 | — | 0090-elements-2.js |
| hasUnits | 4138 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4144 | 7 | — | 0090-elements-2.js |
| numberNodes | 4154 | 41 | — | 0090-elements-2.js |
| plainInto | 4196 | 14 | — | 0090-elements-2.js |
| groupText | 4216 | 14 | — | 0090-elements-2.js |
| mathWords | 4234 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4298 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4329 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4366 | 7 | — | 0090-elements-2.js |
| showResult | 4373 | 20 | — | 0090-elements-2.js |
| showReply | 4393 | 1 | — | 0090-elements-2.js |
| fitLines | 4396 | 33 | — | 0090-elements-2.js |
| isMathWord | 4432 | 1 | — | 0090-elements-2.js |
| mathResult | 4435 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4646 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4647 | 6 | — | 0090-elements-2.js |
| argName | 4733 | 8 | — | 0090-elements-2.js |
| argNames | 4741 | 1 | — | 0090-elements-2.js |
| kindText | 4742 | 7 | — | 0090-elements-2.js |
| localMessage | 4751 | 16 | — | 0090-elements-2.js |
| sayable | 4775 | 1 | — | 0090-elements-2.js |
| POLE | 4776 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4777 | 1 | — | 0090-elements-2.js |
| typedCall | 4779 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4783 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4794 | 1 | — | 0100-giac-1.js |
| casKind | 4798 | 4 | — | 0100-giac-1.js |
| lateReply | 4802 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4804 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4817 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4818 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4828 | 7 | — | 0100-giac-1.js |
| casHint | 4836 | 13 | — | 0100-giac-1.js |
| casLoad | 4852 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4856 | 9 | — | 0100-giac-1.js |
| casFailText | 4867 | 1 | — | 0100-giac-1.js |
| casPlain | 4874 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4875 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4880 | 6 | — | 0100-giac-1.js |
| casChecks | 4889 | 1 | — | 0100-giac-1.js |
| casSame | 4890 | 1 | — | 0100-giac-1.js |
| casClose | 4890 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4891 | 1 | — | 0100-giac-1.js |
| casCheck | 4891 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4898 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4928 | 21 | — | 0100-giac-1.js |
| casAngled | 4954 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4960 | 16 | — | 0100-giac-1.js |
| casSigned | 4979 | 9 | — | 0100-giac-1.js |
| casTry | 4989 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5137 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5160 | 64 | — | 0100-giac-1.js |
| whyNone | 5225 | 6 | — | 0100-giac-1.js |
| topArgs | 5232 | 10 | — | 0100-giac-1.js |
| orderNote | 5244 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5247 | 1 | — | 0100-giac-1.js |
| engineForm | 5248 | 1 | — | 0100-giac-1.js |
| exactAgain | 5259 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5270 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5308 | 15 | — | 0100-giac-1.js |
| quantityName | 5323 | 1 | — | 0100-giac-1.js |
| dimText | 5325 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5337 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5347 | 11 | — | 0100-giac-1.js |
| targetOf | 5358 | 18 | — | 0100-giac-1.js |
| dimSum | 5377 | 1 | — | 0100-giac-1.js |
| powersOf | 5378 | 1 | — | 0100-giac-1.js |
| sourceOf | 5380 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5399 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5400 | 1 | — | 0100-giac-1.js |
| otherKind | 5401 | 1 | — | 0100-giac-1.js |
| nearKind | 5404 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5442 | 25 | — | 0100-giac-1.js |
| showPreview | 5475 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5487 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5488 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5489 | 36 | — | 0100-giac-1.js |
| inchHint | 5528 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5542 | 1 | — | 0100-giac-1.js |
| symbolNote | 5545 | 21 | — | 0100-giac-1.js |
| inNote | 5567 | 4 | — | 0100-giac-1.js |
| inchNote | 5571 | 10 | — | 0100-giac-1.js |
| cutMessage | 5582 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5604 | 1 | — | 0100-giac-1.js |
| fieldStep | 5605 | 1 | — | 0100-giac-1.js |
| later | 5606 | 1 | — | 0100-giac-1.js |
| waits | 5607 | 1 | — | 0100-giac-1.js |
| commit | 5628 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5647 | 7 | — | 0100-giac-1.js |
| exactCame | 5657 | 3 | — | 0100-giac-1.js |
| commitWork | 5660 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5946 | 1 | — | 0100-giac-1.js |
| keptStale | 5947 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5951 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5955 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5965 | 12 | — | 0100-giac-1.js |
| keepLine | 5977 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6018 | 20 | — | 0100-giac-1.js |
| releaseKept | 6040 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6072 | 1 | — | 0100-giac-1.js |
| keptCut | 6079 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6130 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6155 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6183 | 16 | — | 0100-giac-1.js |
| definitionMade | 6199 | 27 | — | 0100-giac-1.js |
| setInput | 6226 | 12 | — | 0100-giac-1.js |
| hasAns | 6244 | 1 | — | 0110-giac-2.js |
| ansResolved | 6245 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6266 | 7 | — | 0110-giac-2.js |
| announce | 6298 | 7 | — | 0110-giac-2.js |
| formBoxes | 6331 | 1 | — | 0110-giac-2.js |
| cfRow | 6333 | 1 | — | 0110-giac-2.js |
| cfCol | 6334 | 1 | — | 0110-giac-2.js |
| cfOp | 6335 | 1 | — | 0110-giac-2.js |
| cfBig | 6336 | 1 | — | 0110-giac-2.js |
| cfT | 6337 | 1 | — | 0110-giac-2.js |
| cfLbl | 6338 | 1 | — | 0110-giac-2.js |
| textWidth | 6438 | 1 | — | 0110-giac-2.js |
| cfTeX | 6440 | 1 | — | 0110-giac-2.js |
| renderTeX | 6441 | 4 | — | 0110-giac-2.js |
| scanBox | 6449 | 11 | — | 0110-giac-2.js |
| boxText | 6461 | 5 | — | 0110-giac-2.js |
| asUnknown | 6469 | 5 | — | 0110-giac-2.js |
| formUnknown | 6477 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6479 | 9 | — | 0110-giac-2.js |
| formVar | 6489 | 5 | — | 0110-giac-2.js |
| formValue | 6494 | 10 | — | 0110-giac-2.js |
| eqNames | 6505 | 4 | — | 0110-giac-2.js |
| countEq | 6509 | 1 | — | 0110-giac-2.js |
| formProblems | 6511 | 36 | — | 0110-giac-2.js |
| formMissing | 6548 | 9 | — | 0110-giac-2.js |
| openForm | 6558 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6681 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6743 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6767 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6817 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6821 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6856 | 7 | — | 0110-giac-2.js |
| showCellPos | 6863 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6868 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6897 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6907 | 1 | — | 0110-giac-2.js |
| buildEquations | 6908 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6942 | 2 | — | 0110-giac-2.js |
| removeEquation | 6944 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6955 | 6 | — | 0110-giac-2.js |
| eqSide | 6962 | 5 | — | 0110-giac-2.js |
| solveExpr | 6967 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6981 | 4 | — | 0110-giac-2.js |
| closeForm | 6985 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6997 | 4 | — | 0110-giac-2.js |
| focusBox | 7004 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7013 | 11 | — | 0110-giac-2.js |
| formEnter | 7027 | 17 | — | 0110-giac-2.js |
| formChanged | 7044 | 68 | — | 0110-giac-2.js |
| revealResult | 7116 | 14 | — | 0110-giac-2.js |
| formInsert | 7131 | 17 | — | 0110-giac-2.js |
| formCalculate | 7148 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7181 | 8 | — | 0110-giac-2.js |
| formRestore | 7189 | 8 | — | 0110-giac-2.js |
| formRemember | 7198 | 19 | — | 0110-giac-2.js |
| keepDraft | 7220 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7225 | 5 | — | 0110-giac-2.js |
| formStep | 7231 | 14 | — | 0110-giac-2.js |
| formClear | 7245 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7256 | 23 | — | 0110-giac-2.js |
| matrixCells | 7280 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7290 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7303 | 8 | — | 0110-giac-2.js |
| tableIn | 7320 | 18 | — | 0110-giac-2.js |
| splitRow | 7338 | 1 | — | 0110-giac-2.js |
| pasteValue | 7345 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7353 | 10 | — | 0110-giac-2.js |
| pastedValues | 7364 | 7 | — | 0110-giac-2.js |
| pastedCells | 7372 | 8 | — | 0110-giac-2.js |
| pasteText | 7382 | 6 | — | 0110-giac-2.js |
| clipApi | 7391 | 1 | — | 0110-giac-2.js |
| clipShow | 7394 | 4 | — | 0110-giac-2.js |
| clipLook | 7398 | 8 | — | 0110-giac-2.js |
| clipPaste | 7406 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7419 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7488 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7497 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7526 | 27 | — | 0110-giac-2.js |
| parseBlock | 7554 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7568 | 21 | — | 0110-giac-2.js |
| formPaste | 7589 | 28 | — | 0110-giac-2.js |
| splitTop | 7619 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7630 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7673 | 9 | — | 0110-giac-2.js |
| hasX | 7688 | 1 | — | 0110-giac-2.js |
| r6 | 7689 | 1 | — | 0110-giac-2.js |
| eqVars | 7690 | 4 | — | 0110-giac-2.js |
| formGraphable | 7694 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7714 | 12 | — | 0110-giac-2.js |
| around | 7726 | 1 | — | 0110-giac-2.js |
| pairText | 7727 | 1 | — | 0110-giac-2.js |
| formGraph | 7728 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7812 | 11 | — | 0120-giac-3.js |
| plotSystem | 7824 | 15 | — | 0120-giac-3.js |
| matrixRows | 7850 | 15 | — | 0120-giac-3.js |
| graphRoute | 7865 | 39 | — | 0120-giac-3.js |
| graphOf | 7904 | 23 | — | 0120-giac-3.js |
| graphLabel | 7928 | 2 | — | 0120-giac-3.js |
| plottable | 7935 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7944 | 1 | — | 0120-giac-3.js |
| beforeClose | 7946 | 4 | — | 0120-giac-3.js |
| selectBox | 7952 | 17 | — | 0120-giac-3.js |
| firstPart | 7971 | 1 | — | 0120-giac-3.js |
| referenceParts | 7985 | 1 | — | 0120-giac-3.js |
| referenceText | 7986 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7987 | 1 | — | 0120-giac-3.js |
| lineRefs | 7989 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7990 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8017 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8039 | 1 | — | 0120-giac-3.js |
| refsPut | 8041 | 22 | — | 0120-giac-3.js |
| putAns | 8067 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8078 | 1 | — | 0120-giac-3.js |
| isOwnName | 8089 | 1 | — | 0120-giac-3.js |
| ansApart | 8090 | 1 | — | 0120-giac-3.js |
| ansFixed | 8091 | 12 | — | 0120-giac-3.js |
| ansNot | 8103 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8117 | 1 | — | 0120-giac-3.js |
| hasConstant | 8150 | 4 | — | 0120-giac-3.js |
| rowValue | 8155 | 9 | — | 0120-giac-3.js |
| insertText | 8168 | 1 | — | 0120-giac-3.js |
| wrapValue | 8169 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8172 | 7 | — | 0120-giac-3.js |
| roundHowText | 8180 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8186 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8192 | 1 | — | 0120-giac-3.js |
| sureZeros | 8197 | 5 | — | 0120-giac-3.js |
| farFrom | 8203 | 8 | — | 0120-giac-3.js |
| halfUlp | 8212 | 1 | — | 0120-giac-3.js |
| keptValue | 8220 | 10 | — | 0120-giac-3.js |
| applyUnc | 8232 | 1 | — | 0120-giac-3.js |
| settlePM | 8237 | 1 | — | 0120-giac-3.js |
| settleUnc | 8242 | 23 | — | 0120-giac-3.js |
| pmRight | 8282 | 1 | — | 0120-giac-3.js |
| lossKind | 8283 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8298 | 1 | — | 0120-giac-3.js |
| lossFound | 8302 | 18 | — | 0120-giac-3.js |
| settleLoss | 8322 | 35 | — | 0120-giac-3.js |
| lossPreview | 8359 | 6 | — | 0120-giac-3.js |
| decParts | 8367 | 1 | — | 0120-giac-3.js |
| sigDigits | 8369 | 1 | — | 0120-giac-3.js |
| roundSig | 8371 | 1 | — | 0120-giac-3.js |
| decAgree | 8373 | 1 | — | 0120-giac-3.js |
| curPrecision | 8375 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8379 | 1 | — | 0120-giac-3.js |
| ansBack | 8395 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8413 | 1 | — | 0120-giac-3.js |
| bigGet | 8419 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8422 | 1 | — | 0120-giac-3.js |
| bigTried | 8423 | 1 | — | 0120-giac-3.js |
| hpGet | 8424 | 1 | — | 0120-giac-3.js |
| selUnc | 8428 | 5 | — | 0120-giac-3.js |
| lineUsable | 8434 | 1 | — | 0120-giac-3.js |
| refApprox | 8436 | 7 | — | 0120-giac-3.js |
| refineRefs | 8447 | 36 | — | 0120-giac-3.js |
| askExact | 8493 | 8 | — | 0120-giac-3.js |
| askValue | 8501 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8511 | 23 | — | 0120-giac-3.js |
| knowSure | 8536 | 26 | — | 0120-giac-3.js |
| sureRefs | 8563 | 6 | — | 0120-giac-3.js |
| lineAgain | 8574 | 1 | — | 0120-giac-3.js |
| ungrouped | 8575 | 1 | — | 0120-giac-3.js |
| bigExact | 8576 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8617 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8629 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8635 | 4 | — | 0120-giac-3.js |
| insertResult | 8640 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8679 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8688 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8690 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8696 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8697 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8705 | 1 | — | 0120-giac-3.js |
| renderHistory | 8713 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8752 | 4 | — | 0120-giac-3.js |
| drawOlder | 8756 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8771 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8775 | 12 | — | 0120-giac-3.js |
| historyItem | 8788 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8851 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8877 | 16 | — | 0120-giac-3.js |
| oneItems | 8900 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8901 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8902 | 11 | — | 0120-giac-3.js |
| oneLines | 8913 | 14 | — | 0120-giac-3.js |
| edgeFade | 8929 | 6 | — | 0120-giac-3.js |
| fadeSel | 8939 | 1 | — | 0120-giac-3.js |
| fadesIn | 8940 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8953 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8965 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8996 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9048 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9049 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9057 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9092 | 1 | — | 0120-giac-3.js |
| historyMenu | 9093 | 93 | — | 0120-giac-3.js |
| functionOfX | 9189 | 8 | — | 0120-giac-3.js |
| outerParens | 9198 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9217 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9276 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9286 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9296 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9309 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9314 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9326 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9328 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9341 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9344 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9364 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9370 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9371 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9378 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9408 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9409 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9413 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9431 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9549 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9596 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9787 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9849 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9884 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9905 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11019 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11033 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11036 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11042 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11043 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11060 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11064 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11065 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11077 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11087 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11149 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11189 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11322 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11364 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11371 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11372 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11384 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11385 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11386 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11387 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11393 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11419 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11433 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11440 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11456 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11524 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11566 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11575 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11584 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11593 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11603 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11619 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11627 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11633 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11649 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11654 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11666 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11667 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11669 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11672 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11678 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11691 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11692 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11694 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11701 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11719 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11730 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11735 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11749 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11765 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11772 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11780 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11781 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11830 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11832 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11879 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11897 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11905 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11926 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11927 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11940 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11956 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11990 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12004 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12011 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12012 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12024 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12029 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12190 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12200 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12218 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12227 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12248 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12254 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12275 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12281 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12291 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12306 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12338 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12343 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12382 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12412 | 4 | — | 0150-a-line-of-the.js |
| layers | 12416 | 17 | — | 0150-a-line-of-the.js |
| panel | 12435 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12480 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12555 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12563 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12580 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12631 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12661 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12688 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12693 | 14 | — | 0160-examples.js |
| runStarter | 12707 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12717 | 1 | — | 0160-examples.js |
| useExample | 12859 | 4 | — | 0160-examples.js |
| openExamples | 12863 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12899 | 8 | — | 0170-catalogs.js |
| readCatalog | 12907 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12961 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12969 | 7 | — | 0170-catalogs.js |
| catName | 13017 | 1 | — | 0170-catalogs.js |
| openCatalog | 13179 | 68 | — | 0170-catalogs.js |
| localName | 13252 | 8 | — | 0170-catalogs.js |
| catalogRow | 13260 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13300 | 6 | — | 0170-catalogs.js |
| argSep | 13308 | 1 | — | 0170-catalogs.js |
| syntaxText | 13309 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13320 | 4 | — | 0170-catalogs.js |
| useItem | 13324 | 5 | — | 0170-catalogs.js |
| unitText | 13367 | 5 | — | 0170-catalogs.js |
| loadSugData | 13372 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13379 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13407 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13423 | 15 | — | 0170-catalogs.js |
| unitsIn | 13440 | 14 | — | 0170-catalogs.js |
| unitNote | 13454 | 1 | — | 0170-catalogs.js |
| conversionChips | 13482 | 13 | — | 0170-catalogs.js |
| nameChips | 13497 | 40 | — | 0170-catalogs.js |
| unitCategory | 13538 | 4 | — | 0170-catalogs.js |
| showSuggest | 13542 | 11 | — | 0170-catalogs.js |
| applySuggest | 13554 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13581 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13623 | 62 | — | 0170-catalogs.js |
| argContext | 13691 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13709 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13746 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13778 | 1 | — | 0180-plot.js |
| topParts | 13780 | 12 | — | 0180-plot.js |
| topEquals | 13793 | 9 | — | 0180-plot.js |
| polarText | 13803 | 1 | — | 0180-plot.js |
| lineItems | 13805 | 28 | — | 0180-plot.js |
| equal2dKey | 13837 | 1 | — | 0180-plot.js |
| equal2dFor | 13838 | 9 | — | 0180-plot.js |
| plotItems | 13847 | 7 | — | 0180-plot.js |
| itemDefines | 13857 | 1 | — | 0180-plot.js |
| boxKind | 13872 | 1 | — | 0180-plot.js |
| tRange | 13874 | 1 | — | 0180-plot.js |
| sampleCurve | 13876 | 28 | — | 0180-plot.js |
| marchCells | 13906 | 48 | — | 0180-plot.js |
| gridAxis | 13954 | 1 | — | 0180-plot.js |
| computeImplicit | 13956 | 50 | — | 0180-plot.js |
| implicitWindow | 14007 | 8 | — | 0180-plot.js |
| shownExpr | 14018 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14030 | 1 | — | 0190-sliders.js |
| fkLetters | 14033 | 4 | — | 0190-sliders.js |
| sliderLetters | 14037 | 10 | — | 0190-sliders.js |
| withSliders | 14048 | 4 | — | 0190-sliders.js |
| sliderOf | 14055 | 9 | — | 0190-sliders.js |
| sliderSet | 14064 | 5 | — | 0190-sliders.js |
| sliderValues | 14069 | 5 | — | 0190-sliders.js |
| sliderShown | 14074 | 1 | — | 0190-sliders.js |
| sliderBox | 14077 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14205 | 22 | — | 0190-sliders.js |
| sliderGif | 14229 | 39 | — | 0190-sliders.js |
| frameWithBand | 14269 | 12 | — | 0190-sliders.js |
| closedCurve | 14283 | 6 | — | 0190-sliders.js |
| selfCrossings | 14295 | 35 | — | 0190-sliders.js |
| crossesItself | 14330 | 40 | — | 0190-sliders.js |
| polarCover | 14379 | 42 | — | 0190-sliders.js |
| overlapShare | 14421 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14461 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14492 | 1 | — | 0190-sliders.js |
| curveValue | 14493 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14514 | 23 | — | 0190-sliders.js |
| computeCurves | 14537 | 12 | — | 0190-sliders.js |
| curvesBox | 14550 | 8 | — | 0190-sliders.js |
| drawCurves | 14558 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14578 | 10 | — | 0190-sliders.js |
| openPlot | 14588 | 213 | — | 0190-sliders.js |
| openPlotWith | 14809 | 30 | — | 0190-sliders.js |
| askEngine | 14844 | 4 | — | 0190-sliders.js |
| askNumber | 14853 | 4 | — | 0190-sliders.js |
| askText | 14859 | 1 | — | 0190-sliders.js |
| withoutC | 14863 | 8 | — | 0190-sliders.js |
| applyPending | 14872 | 45 | — | 0190-sliders.js |
| compute | 14917 | 98 | — | 0190-sliders.js |
| autoView | 15015 | 50 | — | 0190-sliders.js |
| ctlRoom | 15066 | 4 | — | 0190-sliders.js |
| withoutRoom | 15071 | 5 | — | 0190-sliders.js |
| gifRoom | 15077 | 5 | — | 0190-sliders.js |
| niceStep | 15082 | 6 | — | 0190-sliders.js |
| fmt | 15089 | 7 | — | 0190-sliders.js |
| gridValues | 15098 | 8 | — | 0190-sliders.js |
| viewOk | 15107 | 4 | — | 0190-sliders.js |
| draw | 15111 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15222 | 27 | — | 0190-sliders.js |
| shortValue | 15251 | 10 | — | 0190-sliders.js |
| zoom | 15261 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15292 | 134 | — | 0190-sliders.js |
| showPoint | 15426 | 22 | — | 0190-sliders.js |
| setItems | 15449 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15481 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15529 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15530 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15535 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15551 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15555 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15556 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15571 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15600 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15610 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15635 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15696 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15702 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15704 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15708 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15719 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15730 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15740 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15766 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15784 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15808 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15820 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15829 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15832 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15834 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15842 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15862 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15885 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15893 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15895 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15909 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15937 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15943 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15958 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15966 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15968 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15988 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16011 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16017 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16024 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16046 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16077 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16083 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16093 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16125 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16145 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16147 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16157 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16175 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16183 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16190 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16207 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16219 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16232 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16234 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16239 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16245 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16246 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16248 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16249 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16256 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16266 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16274 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16326 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16331 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16339 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16354 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16386 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16455 | 65 | — | 0230-area.js |
| syncAreaBox | 16521 | 8 | — | 0230-area.js |
| setAreaOpen | 16531 | 11 | — | 0230-area.js |
| revToggled | 16544 | 11 | — | 0230-area.js |
| revFailed | 16563 | 6 | — | 0230-area.js |
| revLit | 16569 | 1 | — | 0230-area.js |
| revTo3d | 16570 | 25 | — | 0230-area.js |
| revHint | 16597 | 13 | — | 0230-area.js |
| revReady | 16612 | 7 | — | 0230-area.js |
| buildShapes | 16623 | 27 | — | 0230-area.js |
| buildShapes2d | 16650 | 1 | — | 0230-area.js |
| drawShape2d | 16653 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16665 | 23 | — | 0230-area.js |
| areaG | 16688 | 1 | — | 0230-area.js |
| areaTyped | 16692 | 1 | — | 0230-area.js |
| areaPairChanged | 16693 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16765 | 16 | — | 0230-area.js |
| findCrossings | 16785 | 44 | — | 0230-area.js |
| crossingsOver | 16832 | 12 | — | 0230-area.js |
| niceNumber | 16846 | 14 | — | 0230-area.js |
| short | 16860 | 1 | — | 0230-area.js |
| splitRoots | 16862 | 8 | — | 0230-area.js |
| computeArea | 16873 | 12 | — | 0230-area.js |
| areaNotDrawn | 16886 | 10 | — | 0230-area.js |
| areaKey | 16897 | 4 | — | 0230-area.js |
| showAreaMode | 16901 | 7 | — | 0230-area.js |
| setAreaMode | 16908 | 11 | — | 0230-area.js |
| revealArea | 16920 | 9 | — | 0230-area.js |
| computeAreaOnly | 16930 | 95 | — | 0230-area.js |
| seriesY | 17027 | 11 | — | 0230-area.js |
| drawArea | 17038 | 88 | — | 0230-area.js |
| fmtK | 17127 | 5 | — | 0230-area.js |
| revState | 17133 | 4 | — | 0230-area.js |
| revUndoable | 17137 | 12 | — | 0230-area.js |
| revRestore | 17149 | 7 | — | 0230-area.js |
| revOpen | 17157 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17176 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17177 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17179 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17184 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17196 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17199 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17212 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17227 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17276 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17283 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17290 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17301 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17324 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17345 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17359 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17369 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17373 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17428 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17430 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17576 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17603 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17694 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17840 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17872 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17885 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17901 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17902 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17904 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17916 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17929 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17936 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17940 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17951 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18157 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18174 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18340 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18358 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18361 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18385 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18405 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18412 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18437 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18450 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18516 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18629 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18664 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18677 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18707 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18729 | 1 | — | 0260-volume.js |
| shapeTo3d | 18731 | 7 | — | 0260-volume.js |
| buildVolume3d | 18738 | 146 | — | 0260-volume.js |
| volumeAuto | 18886 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18898 | 7 | — | 0260-volume.js |
| drawSphere | 18907 | 26 | — | 0260-volume.js |
| clearVolume | 18934 | 8 | — | 0260-volume.js |
| setVolumeShade | 18944 | 15 | — | 0260-volume.js |
| solidNow | 18967 | 7 | — | 0260-volume.js |
| showSolidValues | 18974 | 17 | — | 0260-volume.js |
| solidRefresh | 18992 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18997 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19004 | 30 | — | 0260-volume.js |
| volumeSetup | 19035 | 10 | — | 0260-volume.js |
| realRegion | 19055 | 10 | — | 0260-volume.js |
| findRealRegion | 19065 | 58 | — | 0260-volume.js |
| signChanges | 19124 | 9 | — | 0260-volume.js |
| polar | 19133 | 1 | — | 0260-volume.js |
| regionExpr | 19136 | 6 | — | 0260-volume.js |
| regionNumeric | 19144 | 10 | — | 0260-volume.js |
| regionDigits | 19155 | 1 | — | 0260-volume.js |
| regionExact | 19161 | 1 | — | 0260-volume.js |
| regionIntegral | 19164 | 8 | — | 0260-volume.js |
| aboutValue | 19173 | 1 | — | 0260-volume.js |
| computeVolume | 19176 | 32 | — | 0260-volume.js |
| encOffer | 19211 | 9 | — | 0260-volume.js |
| computeSurface | 19222 | 71 | — | 0260-volume.js |
| encD | 19316 | 1 | — | 0260-volume.js |
| encGrid | 19318 | 5 | — | 0260-volume.js |
| encParts | 19324 | 22 | — | 0260-volume.js |
| encEdge | 19348 | 14 | — | 0260-volume.js |
| nearSimples | 19363 | 12 | — | 0260-volume.js |
| nearSimple | 19375 | 1 | — | 0260-volume.js |
| shiftSq | 19377 | 1 | — | 0260-volume.js |
| encValues | 19379 | 1 | — | 0260-volume.js |
| encRound | 19381 | 39 | — | 0260-volume.js |
| encRect | 19422 | 33 | — | 0260-volume.js |
| encSum | 19457 | 28 | — | 0260-volume.js |
| encNumeric | 19487 | 6 | — | 0260-volume.js |
| encText | 19494 | 12 | — | 0260-volume.js |
| encExpr | 19508 | 13 | — | 0260-volume.js |
| encIntegral | 19523 | 20 | — | 0260-volume.js |
| encRegion | 19546 | 34 | — | 0260-volume.js |
| computeEnclosed | 19581 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19671 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19672 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19685 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19697 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19718 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19720 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19820 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19893 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19910 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19910 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19912 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19920 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19935 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19943 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19949 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19984 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19994 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20006 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20090 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20096 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20105 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20184 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20186 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20195 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20220 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20251 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20317 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20337 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20350 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20361 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20362 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20368 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20426 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20427 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20427 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20428 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20429 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20430 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20431 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20468 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20482 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20483 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20489 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20513 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20522 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20557 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20564 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20567 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20574 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20592 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20599 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20627 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20634 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20639 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20640 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20830 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20843 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20893 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20901 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20917 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20951 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20969 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20970 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20977 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20983 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20995 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21000 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21015 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21034 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21055 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21105 | 10 | — | 0290-3d-plot-1.js |
| labText | 21116 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21119 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21120 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21131 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21146 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21151 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21170 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21185 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21214 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21216 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21218 | 1 | — | 0290-3d-plot-1.js |
| digits | 21220 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21230 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21234 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21241 | 29 | — | 0290-3d-plot-1.js |
| digText | 21271 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21280 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21282 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21284 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21288 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21300 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21380 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21389 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21405 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21412 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21585 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21612 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21641 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21662 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21674 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21687 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21700 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21758 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21761 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21790 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21868 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21899 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21940 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21985 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21992 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21998 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22007 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22012 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22018 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22019 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22020 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22024 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22025 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22026 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22034 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22086 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22110 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22167 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22197 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22230 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22254 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22261 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22320 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22327 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22538 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22557 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22600 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22603 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22604 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22606 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22610 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22616 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22731 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22780 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22800 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22935 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22948 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23005 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23126 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23291 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23334 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23535 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23556 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23558 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23569 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23588 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23619 | 1 | — | 0310-3d-plot-3.js |
| pp | 23621 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23624 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23631 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23641 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23648 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23686 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23726 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23734 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23741 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23771 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23773 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23780 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23797 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23811 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23886 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24001 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24071 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24100 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24153 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24178 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24237 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24249 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24501 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24505 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25292 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25305 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25326 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25357 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25577 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25578 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25580 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25589 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25590 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25592 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25595 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25596 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25602 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25613 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25614 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25627 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25660 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25674 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25694 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25717 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25741 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25761 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25778 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25783 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25789 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25803 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25804 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25821 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25847 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25858 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25882 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25895 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25922 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26465 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26471 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26473 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26492 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26550 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26554 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26560 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26568 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26581 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26786 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26848 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26851 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26854 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26855 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26856 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26882 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26889 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26901 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26910 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26930 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26953 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26959 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26963 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26982 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27020 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27064 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27098 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27100 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27101 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27107 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27109 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27121 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27134 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27146 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27157 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27176 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27189 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27211 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27218 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27230 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27235 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27280 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27308 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27323 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27371 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27594 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27619 | 14 | — | 0380-user-definitions.js |
| noteNames | 27634 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27653 | 8 | — | 0380-user-definitions.js |
| noArgument | 27662 | 1 | — | 0380-user-definitions.js |
| savedForm | 27664 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27669 | 30 | — | 0380-user-definitions.js |
| renameDef | 27703 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27714 | 5 | — | 0380-user-definitions.js |
| defsNow | 27720 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27726 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27742 | 1 | — | 0380-user-definitions.js |
| openDefs | 27743 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27898 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27906 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27925 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27953 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27963 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27964 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27973 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27984 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27994 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28038 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28059 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28071 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28084 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28097 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28098 | 28 | — | 0400-history-search-selection.js |
| selKey | 28131 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28132 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28156 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28181 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28189 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28218 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28226 | 12 | — | 0400-history-search-selection.js |
| selMore | 28238 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28311 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28316 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28328 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28329 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28345 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28354 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28384 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28398 | 7 | — | 0410-memory-keys.js |
| showMemory | 28405 | 10 | — | 0410-memory-keys.js |
| memOp | 28421 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28440 | 1 | — | 0410-memory-keys.js |
| memRecall | 28449 | 3 | — | 0410-memory-keys.js |
| memAdd | 28454 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28524 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28530 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28547 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28552 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28569 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28579 | 5 | — | 0420-what-is-new.js |
| CARDS | 28586 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28594 | 5 | — | 0420-what-is-new.js |
| closeNews | 28601 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28602 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28646 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28669 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28670 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28673 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28684 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28686 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28715 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28725 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28730 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28739 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28789 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28791 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28807 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28817 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28827 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28835 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28837 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28858 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28880 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28898 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28907 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28924 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28927 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28933 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28942 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28952 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28963 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28988 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28992 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28999 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29020 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29021 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29035 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29041 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29047 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29062 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29166 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29173 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29201 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29207 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29216 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29223 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29230 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29232 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29238 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29243 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29248 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29249 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29250 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29259 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29264 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29275 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29282 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29306 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29309 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29326 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29357 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29364 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29367 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29370 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29374 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29385 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29404 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29626 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29644 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29646 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29654 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29658 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29665 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29674 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29681 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29688 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29716 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29717 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29721 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29733 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29747 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29809 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29842 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29929 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29942 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29979 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29981 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29983 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29986 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29993 | 1 | — | 0440-everyday-calculations.js |
| grown | 29996 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29998 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30077 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30079 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30118 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30125 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30127 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30128 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30130 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30130 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30132 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30134 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30137 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30141 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30141 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30143 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30144 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30145 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30147 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30149 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30162 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30166 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30167 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30171 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30230 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30240 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30250 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30348 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30422 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30471 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30548 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30592 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30602 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30662 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30669 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30671 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30691 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30692 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30698 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30699 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30745 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30760 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30764 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30770 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30776 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30823 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30839 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30841 | 5 | — | 0460-statistics-1.js |
| statNum | 30847 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30862 | 5 | — | 0460-statistics-1.js |
| statVal | 30871 | 4 | — | 0460-statistics-1.js |
| statPlain | 30883 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30894 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30906 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30918 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30931 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30938 | 4 | — | 0460-statistics-1.js |
| statMedian | 30948 | 1 | — | 0460-statistics-1.js |
| statSum | 30952 | 5 | — | 0460-statistics-1.js |
| statOne | 30958 | 17 | — | 0460-statistics-1.js |
| allSame | 30978 | 1 | — | 0460-statistics-1.js |
| statLine | 30981 | 17 | — | 0460-statistics-1.js |
| statR2 | 31000 | 10 | — | 0460-statistics-1.js |
| statModels | 31011 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31131 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31145 | 1 | — | 0460-statistics-1.js |
| notePut | 31146 | 1 | — | 0460-statistics-1.js |
| noteSum | 31147 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31148 | 21 | — | 0460-statistics-1.js |
| slipKey | 31197 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31199 | 155 | — | 0460-statistics-1.js |
| importDecode | 31369 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31387 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31408 | 7 | — | 0460-statistics-1.js |
| importParse | 31416 | 33 | — | 0460-statistics-1.js |
| importFailText | 31449 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31460 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31475 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31551 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31575 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31581 | 2 | — | 0460-statistics-1.js |
| noteWord | 31585 | 1 | — | 0460-statistics-1.js |
| noteUses | 31587 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31601 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32295 | 9 | — | 0470-statistics-2.js |
| DISTS | 32305 | 7 | — | 0470-statistics-2.js |
| distCheck | 32314 | 7 | — | 0470-statistics-2.js |
| distPdf | 32322 | 14 | — | 0470-statistics-2.js |
| distMoments | 32357 | 7 | — | 0470-statistics-2.js |
| distRange | 32364 | 8 | — | 0470-statistics-2.js |
| distExpr | 32378 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32395 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32438 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32466 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32482 | 8 | — | 0470-statistics-2.js |
| tickNum | 32490 | 1 | — | 0470-statistics-2.js |
| binStep | 32494 | 10 | — | 0470-statistics-2.js |
| statPoly | 32505 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32526 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32528 | 1 | — | 0470-statistics-2.js |
| statsNow | 32534 | 1 | — | 0470-statistics-2.js |
| statsWith | 32541 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32553 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32576 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32590 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33340 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33344 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33345 | 1 | — | 0470-statistics-2.js |
| unitKind | 33356 | 1 | — | 0470-statistics-2.js |
| convUnits | 33359 | 1 | — | 0470-statistics-2.js |
| unitShort | 33361 | 1 | — | 0470-statistics-2.js |
| unitName | 33363 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33365 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33366 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33368 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33370 | 4 | — | 0470-statistics-2.js |
| plainText | 33380 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33382 | 6 | — | 0470-statistics-2.js |
| currencySign | 33389 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33394 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33396 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33399 | 1 | — | 0470-statistics-2.js |
| unitParts | 33401 | 12 | — | 0470-statistics-2.js |
| unitFind | 33414 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33428 | 33 | — | 0470-statistics-2.js |
| openConverter | 33463 | 5 | — | 0470-statistics-2.js |
| convertPane | 33475 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33482 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33935 | 1 | — | 0480-tools-1.js |
| toolMatches | 33936 | 6 | — | 0480-tools-1.js |
| toolTexts | 33947 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33960 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33969 | 4 | — | 0480-tools-1.js |
| toolMoment | 33978 | 1 | — | 0480-tools-1.js |
| toolCopy | 33979 | 1 | — | 0480-tools-1.js |
| toolKeep | 33980 | 1 | — | 0480-tools-1.js |
| toolMemo | 33982 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33983 | 1 | — | 0480-tools-1.js |
| itApi | 33984 | 8 | — | 0480-tools-1.js |
| loadCAD | 33993 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33999 | 4 | — | 0480-tools-1.js |
| cadApi | 34003 | 12 | — | 0480-tools-1.js |
| openCAD | 34015 | 4 | — | 0480-tools-1.js |
| pickCad | 34021 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34046 | 8 | — | 0480-tools-1.js |
| cadArrived | 34054 | 26 | — | 0480-tools-1.js |
| loadAR | 34081 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34084 | 4 | — | 0480-tools-1.js |
| arApi | 34090 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34097 | 3 | — | 0480-tools-1.js |
| loadTech | 34103 | 4 | — | 0480-tools-1.js |
| jsonOf | 34107 | 1 | — | 0480-tools-1.js |
| techApi | 34108 | 23 | — | 0480-tools-1.js |
| openTech | 34131 | 3 | — | 0480-tools-1.js |
| openToolLine | 34135 | 1 | — | 0480-tools-1.js |
| itKindOf | 34140 | 17 | — | 0480-tools-1.js |
| itWork | 34157 | 4 | — | 0480-tools-1.js |
| itPreview | 34162 | 8 | — | 0480-tools-1.js |
| itCommit | 34171 | 13 | — | 0480-tools-1.js |
| updateItBand | 34187 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34203 | 3 | — | 0480-tools-1.js |
| useTool | 34206 | 11 | — | 0480-tools-1.js |
| toolRow | 34217 | 5 | — | 0480-tools-1.js |
| openTools | 34222 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34288 | 2 | — | 0480-tools-1.js |
| PV | 34291 | 23 | — | 0480-tools-1.js |
| PHYS | 34316 | 146 | — | 0480-tools-1.js |
| sigDigits | 34463 | 8 | — | 0480-tools-1.js |
| sigRound | 34475 | 16 | — | 0480-tools-1.js |
| unitShow | 34492 | 1 | — | 0480-tools-1.js |
| supNum | 34493 | 1 | — | 0480-tools-1.js |
| unitDim | 34496 | 8 | — | 0480-tools-1.js |
| closedExpr | 34507 | 1 | — | 0480-tools-1.js |
| physValue | 34508 | 16 | — | 0480-tools-1.js |
| physParse | 34525 | 6 | — | 0480-tools-1.js |
| physAsk | 34544 | 1 | — | 0480-tools-1.js |
| physGate | 34546 | 21 | — | 0480-tools-1.js |
| physSolve | 34567 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34619 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34816 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34817 | 1 | — | 0480-tools-1.js |
| prRng | 34820 | 5 | — | 0480-tools-1.js |
| prGcd | 34825 | 1 | — | 0480-tools-1.js |
| prQ | 34826 | 1 | — | 0480-tools-1.js |
| prQtext | 34827 | 1 | — | 0480-tools-1.js |
| prPoly | 34830 | 9 | — | 0480-tools-1.js |
| prMake | 34840 | 75 | — | 0480-tools-1.js |
| prSteps | 34916 | 1 | — | 0480-tools-1.js |
| prAsk | 34917 | 6 | — | 0480-tools-1.js |
| prAnswer | 34924 | 8 | — | 0480-tools-1.js |
| prParts | 34933 | 7 | — | 0480-tools-1.js |
| prJudge | 34941 | 23 | — | 0480-tools-1.js |
| prHint | 34965 | 11 | — | 0480-tools-1.js |
| prRedo | 34976 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34977 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34978 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34982 | 2 | — | 0480-tools-1.js |
| prIsIT | 34984 | 1 | — | 0480-tools-1.js |
| prSub | 34985 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34986 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34987 | 76 | — | 0480-tools-1.js |
| prAskIT | 35063 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35089 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35101 | 18 | — | 0480-tools-1.js |
| prHintIT | 35120 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35148 | 32 | — | 0480-tools-1.js |
| itGoName | 35296 | 6 | — | 0490-tools-2.js |
| itGo | 35302 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35307 | 23 | — | 0490-tools-2.js |
| openITIndex | 35330 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35344 | 13 | — | 0490-tools-2.js |
| prPrint | 35357 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35367 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35477 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35561 | 1 | — | 0490-tools-2.js |
| cardOf | 35570 | 1 | — | 0490-tools-2.js |
| levelName | 35571 | 1 | — | 0490-tools-2.js |
| openLearn | 35572 | 30 | — | 0490-tools-2.js |
| cardGraph | 35603 | 37 | — | 0490-tools-2.js |
| cardExample | 35644 | 18 | — | 0490-tools-2.js |
| cardSection | 35662 | 1 | — | 0490-tools-2.js |
| symLearned | 35679 | 1 | — | 0490-tools-2.js |
| symDictInto | 35680 | 25 | — | 0490-tools-2.js |
| symExample | 35709 | 7 | — | 0490-tools-2.js |
| symSlider | 35717 | 28 | — | 0490-tools-2.js |
| openSymCard | 35746 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35773 | 33 | — | 0490-tools-2.js |
| openCard | 35807 | 34 | — | 0490-tools-2.js |
| autoArgs | 35842 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35843 | 27 | — | 0490-tools-2.js |
| keyWhere | 35874 | 8 | — | 0490-tools-2.js |
| howShown | 35882 | 1 | — | 0490-tools-2.js |
| howGo | 35883 | 1 | — | 0490-tools-2.js |
| howRow | 35884 | 9 | — | 0490-tools-2.js |
| cardForLine | 35894 | 24 | — | 0490-tools-2.js |
| cardKeys | 35919 | 1 | — | 0490-tools-2.js |
| cardHow | 35924 | 7 | — | 0490-tools-2.js |
| lsE | 35932 | 1 | — | 0490-tools-2.js |
| lsS | 35933 | 1 | — | 0490-tools-2.js |
| ownText | 35935 | 1 | — | 0490-tools-2.js |
| lessonFill | 35946 | 10 | — | 0490-tools-2.js |
| prHow | 35958 | 1 | — | 0490-tools-2.js |
| unitSheet | 35961 | 10 | — | 0490-tools-2.js |
| newestLine | 35974 | 1 | — | 0490-tools-2.js |
| openToolId | 35975 | 1 | — | 0490-tools-2.js |
| open3dTry | 35976 | 7 | — | 0490-tools-2.js |
| needLine | 35983 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35984 | 36 | — | 0490-tools-2.js |
| openAppCard | 36020 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36039 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36044 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36052 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36064 | 8 | — | 0500-lists.js |
| openLists | 36072 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36096 | 2 | — | 0510-result-actions.js |
| copyActs | 36098 | 1 | — | 0510-result-actions.js |
| valueSheet | 36099 | 6 | — | 0510-result-actions.js |
| resultSheet | 36113 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36126 | 7 | — | 0510-result-actions.js |
| keepResult | 36141 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36151 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36324 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36532 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36575 | 1 | — | 0520-settings.js |
| updateChips | 36576 | 12 | — | 0520-settings.js |
| fitBar | 36596 | 6 | — | 0520-settings.js |
| fitEntry | 36621 | 27 | — | 0520-settings.js |
| fieldInSight | 36650 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36660 | 10 | — | 0520-settings.js |
| precisionOther | 36671 | 6 | — | 0520-settings.js |
| cycle | 36677 | 7 | — | 0520-settings.js |
| quickNow | 36688 | 1 | — | 0520-settings.js |
| quickSheet | 36689 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36711 | 6 | — | 0520-settings.js |
| saveSettings | 36722 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36740 | 5 | — | 0530-about.js |
| shareApp | 36746 | 6 | — | 0530-about.js |
| sendFeedback | 36754 | 9 | — | 0530-about.js |
| openAbout | 36763 | 51 | — | 0530-about.js |
| loadLicenses | 36815 | 10 | — | 0530-about.js |
| openLicenses | 36825 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36854 | 1 | — | 0540-pro.js |
| proPrompt | 36860 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36897 | 5 | — | 0540-pro.js |
| openTerms | 36905 | 1 | — | 0540-pro.js |
| cautionLine | 36911 | 4 | — | 0540-pro.js |
| joinSentences | 36916 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36921 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36933 | 1 | — | 0540-pro.js |
| PRO_LINE | 36935 | 24 | — | 0540-pro.js |
| PRO_INFO | 36960 | 32 | — | 0540-pro.js |
| proFeatures | 36996 | 7 | — | 0540-pro.js |
| proIco | 37026 | 6 | — | 0540-pro.js |
| freeFeatures | 37033 | 6 | — | 0540-pro.js |
| openPro | 37039 | 7 | — | 0540-pro.js |
| proStrip | 37050 | 18 | — | 0540-pro.js |
| fillPro | 37068 | 78 | — | 0540-pro.js |
| buyPro | 37146 | 4 | — | 0540-pro.js |
| restorePro | 37150 | 5 | — | 0540-pro.js |
| proChanged | 37156 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37172 | 30 | — | 0550-export.js |
| plainNumber | 37207 | 4 | — | 0550-export.js |
| clearHistImport | 37219 | 4 | histImport | 0550-export.js |
| importHistory | 37223 | 6 | histImport | 0550-export.js |
| csvContext | 37244 | 6 | — | 0550-export.js |
| readContext | 37250 | 13 | — | 0550-export.js |
| mapSnapshot | 37263 | 1 | — | 0550-export.js |
| fitFormOk | 37268 | 1 | — | 0550-export.js |
| histArith | 37269 | 1 | — | 0550-export.js |
| histValueOk | 37270 | 1 | — | 0550-export.js |
| saysExact | 37273 | 1 | — | 0550-export.js |
| keptValueOk | 37274 | 1 | — | 0550-export.js |
| histDec | 37282 | 1 | — | 0550-export.js |
| histKindCell | 37290 | 1 | — | 0550-export.js |
| histValueCell | 37298 | 1 | — | 0550-export.js |
| histSolFits | 37301 | 9 | — | 0550-export.js |
| histValueFits | 37313 | 21 | — | 0550-export.js |
| histToolFromFile | 37338 | 15 | — | 0550-export.js |
| exprForm | 37357 | 1 | — | 0550-export.js |
| histKeyExpr | 37358 | 1 | — | 0550-export.js |
| histFromComma | 37360 | 7 | — | 0550-export.js |
| histFromFile | 37371 | 6 | — | 0550-export.js |
| histExprFromFile | 37380 | 4 | — | 0550-export.js |
| histMinute | 37386 | 1 | — | 0550-export.js |
| histFileSame | 37399 | 23 | — | 0550-export.js |
| histAnswerKey | 37425 | 6 | — | 0550-export.js |
| histSameLine | 37434 | 2 | — | 0550-export.js |
| renumberRead | 37440 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37455 | 6 | — | 0550-export.js |
| parseHistoryFile | 37462 | 94 | — | 0550-export.js |
| histCsvKey | 37581 | 1 | — | 0550-export.js |
| readHistoryFile | 37590 | 85 | histPinned | 0550-export.js |
| historyFileText | 37679 | 1 | — | 0550-export.js |
| exportHistory | 37682 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37713 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37718 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37726 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37736 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37742 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37751 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37769 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37799 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37822 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37829 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37866 | 7 | — | 0570-back-pause.js |
| resetKeys | 37877 | 5 | — | 0570-back-pause.js |
| resetSheet | 37882 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37907 | 12 | — | 0570-back-pause.js |
| undoReady | 37921 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37925 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37927 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37930 | 7 | — | 0570-back-pause.js |
| resetAll | 37937 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37967 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37976 | 23 | — | 0570-back-pause.js |
| defsOf | 37999 | 1 | — | 0570-back-pause.js |
| namesGone | 38001 | 10 | — | 0570-back-pause.js |
| putBackLater | 38014 | 7 | — | 0570-back-pause.js |
| lostSheet | 38023 | 10 | — | 0570-back-pause.js |
| resetUndo | 38033 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38094 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38103 | 4 | — | 0570-back-pause.js |
| plainObj | 38107 | 1 | — | 0570-back-pause.js |
| keptInner | 38109 | 1 | — | 0570-back-pause.js |
| nameOk | 38111 | 1 | — | 0570-back-pause.js |
| textOk | 38112 | 1 | — | 0570-back-pause.js |
| defVarOk | 38113 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38114 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38117 | 2 | — | 0570-back-pause.js |
| backupValue | 38120 | 57 | — | 0570-back-pause.js |
| backupCheck | 38180 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38229 | 4 | — | 0570-back-pause.js |
| utf8Size | 38254 | 10 | — | 0570-back-pause.js |
| megabytes | 38264 | 1 | — | 0570-back-pause.js |
| groupedInt | 38265 | 1 | — | 0570-back-pause.js |
| backupOver | 38267 | 35 | — | 0570-back-pause.js |
| backupData | 38303 | 24 | — | 0570-back-pause.js |
| backupExport | 38327 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38364 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38378 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38396 | 13 | — | 0570-back-pause.js |
| backupArrived | 38410 | 7 | — | 0570-back-pause.js |
| backupSheet | 38418 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38448 | 1 | — | 0570-back-pause.js |
| defineEach | 38450 | 13 | — | 0570-back-pause.js |
| backupApply | 38463 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38514 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38515 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38548 | 3 | — | 0580-boot.js |
| activeSkin | 38551 | 1 | — | 0580-boot.js |
| skinFace | 38553 | 6 | — | 0580-boot.js |
| openSettingAt | 38560 | 8 | — | 0580-boot.js |
| openThemes | 38569 | 5 | — | 0580-boot.js |
| closeSkinTip | 38579 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38580 | 21 | skinTip | 0580-boot.js |
| tellBars | 38604 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38614 | 7 | — | 0580-boot.js |
| addKeyHint | 38622 | 4 | — | 0580-boot.js |
| syncKeyHints | 38626 | 6 | — | 0580-boot.js |
| fitKeyHints | 38634 | 13 | — | 0580-boot.js |
| applyTheme | 38648 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38679 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38704 | 19 | — | 0580-boot.js |
| chooseLanguage | 38726 | 5 | — | 0580-boot.js |
| langAutoLabel | 38732 | 5 | — | 0580-boot.js |
| langAutoNote | 38737 | 1 | — | 0580-boot.js |
| setLanguage | 38738 | 25 | — | 0580-boot.js |
| boot | 38787 | 29 | — | 0580-boot.js |
| startupMark | 38821 | 8 | — | 0580-boot.js |
| startEngine | 38829 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
