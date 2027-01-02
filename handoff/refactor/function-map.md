# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,207、ページの関数の一番上の関数 1,846、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25112 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33656 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32651 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26549 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5940 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34581 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30273 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24856 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28004 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15124 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37513 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18562 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27219 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23941 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9939 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21245 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35741 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22934 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22017 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18785 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12493 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23733 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32244 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28445 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19349 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35432 | 146 | tools | 0480-tools-1.js |
| revShells | 18041 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18305 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5238 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15853 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12664 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1908 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1729 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11683 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1915 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2425 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28626 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9066 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28769 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32523 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1912 | 63 | 2 | keepLine, releaseKept |
| histSel | 1889 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1917 | 8 | 2 | liveCell, liveCellOff |
| page | 2193 | 8 | 2 | setPage, settingsChanged |
| sugData | 13855 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1891 | 5 | 2 | memAdd, memOp |
| backupTip | 39730 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1889 | 4 | 2 | closeNews, showNews |
| fromBand | 1918 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5862 | 4 | 2 | commit, commitWork |
| stopping | 5862 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39795 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1917 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3680 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5862 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13176 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13855 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38413 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39035 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3680 | 13 | 1 | tryEngine |
| ansNos | 1747 | 10 | 1 | setAnsNos |
| PRO | 1287 | 6 | 1 | proChanged |
| dualKeys | 2425 | 6 | 1 | applyDualKeys |
| rpnKeys | 2380 | 5 | 1 | buildKeypad |
| digitsSeen | 29682 | 4 | 1 | digitsMark |
| histQuery | 1889 | 3 | 1 | closeHistSearch |
| liveRes | 1916 | 3 | 1 | showPreview |
| histReveal | 1921 | 3 | 1 | revealHistLine |
| histTouching | 1931 | 3 | 1 | histTouchEnd |
| pinch | 2042 | 3 | 1 | bindPinch |
| engineName | 37925 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2539 | 2 | 1 | progBand |
| rpnEl | 2739 | 2 | 1 | rpnPaint |
| previewTimer | 3680 | 2 | 1 | exprChanged |
| busyTimer | 5862 | 2 | 1 | commitWork |
| flashTimer | 6233 | 2 | 1 | flashRecorded |
| iRad | 16268 | 2 | 1 | computeCurveSolid |
| engineError | 37925 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1915 | 1 | 1 | insertResult |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1218 | 1 | — | 0050-number-format.js |
| barsProblem | 1222 | 5 | — | 0050-number-format.js |
| givenExpr | 1229 | 4 | — | 0050-number-format.js |
| formatProblem | 1234 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1288 | 8 | — | 0060-pro.js |
| proOffered | 1296 | 1 | — | 0060-pro.js |
| hasPro | 1297 | 1 | — | 0060-pro.js |
| proGate | 1368 | 6 | — | 0060-pro.js |
| maxPrecision | 1374 | 1 | — | 0060-pro.js |
| try3dLeft | 1384 | 4 | — | 0060-pro.js |
| can3d | 1388 | 1 | — | 0060-pro.js |
| may3d | 1390 | 1 | — | 0060-pro.js |
| open3dOk | 1392 | 6 | — | 0060-pro.js |
| startTry3d | 1398 | 6 | — | 0060-pro.js |
| endTry3d | 1405 | 7 | — | 0060-pro.js |
| showTry3d | 1412 | 1 | — | 0060-pro.js |
| trycadLeft | 1417 | 1 | — | 0060-pro.js |
| trycadMark | 1421 | 1 | — | 0060-pro.js |
| trycadWasOn | 1422 | 1 | — | 0060-pro.js |
| cadOk | 1423 | 12 | — | 0060-pro.js |
| endTrycad | 1435 | 6 | — | 0060-pro.js |
| left3d | 1443 | 6 | — | 0060-pro.js |
| reviewApi | 1473 | 4 | — | 0060-pro.js |
| reviewRec | 1477 | 1 | — | 0060-pro.js |
| installTime | 1485 | 6 | — | 0060-pro.js |
| reviewWhy | 1492 | 22 | — | 0060-pro.js |
| reviewMoment | 1515 | 6 | — | 0060-pro.js |
| askReview | 1521 | 6 | — | 0060-pro.js |
| reviewNote | 1527 | 1 | — | 0060-pro.js |
| noteUse | 1533 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1538 | 9 | — | 0060-pro.js |
| reviewDone | 1548 | 7 | — | 0060-pro.js |
| decimalsOnly | 1562 | 1 | — | 0060-pro.js |
| withFraction | 1564 | 1 | — | 0060-pro.js |
| optsFor | 1565 | 4 | — | 0060-pro.js |
| addNotes | 1572 | 4 | — | 0060-pro.js |
| exactBeside | 1579 | 4 | — | 0060-pro.js |
| plainerForms | 1583 | 19 | — | 0060-pro.js |
| engineOpts | 1602 | 7 | — | 0060-pro.js |
| timeLimit | 1634 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1652 | 14 | — | 0070-history.js |
| histLineCheck | 1694 | 16 | — | 0070-history.js |
| validAnsNo | 1710 | 1 | — | 0070-history.js |
| histNoOf | 1728 | 1 | — | 0070-history.js |
| numberLines | 1731 | 6 | histNo | 0070-history.js |
| ansSkip | 1746 | 1 | — | 0070-history.js |
| setAnsNos | 1755 | 4 | ansNos | 0070-history.js |
| ansOf | 1761 | 13 | — | 0070-history.js |
| ansFollowHistory | 1776 | 9 | — | 0070-history.js |
| ansOfNow | 1786 | 7 | — | 0070-history.js |
| keepAsAns | 1795 | 15 | — | 0070-history.js |
| ansAgain | 1810 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1833 | 6 | — | 0070-history.js |
| ansNowAt | 1840 | 6 | — | 0070-history.js |
| toAsk | 1861 | 1 | — | 0070-history.js |
| askUses | 1862 | 16 | — | 0070-history.js |
| saveHistoryNow | 1879 | 1 | — | 0070-history.js |
| trimHistory | 1882 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1941 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1947 | 1 | — | 0080-elements-1.js |
| histUser | 1948 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1949 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1975 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2016 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2022 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2043 | 1 | — | 0080-elements-1.js |
| pinchApply | 2046 | 9 | — | 0080-elements-1.js |
| freezeLong | 2059 | 9 | — | 0080-elements-1.js |
| thawLong | 2068 | 1 | — | 0080-elements-1.js |
| bindPinch | 2069 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2179 | 1 | — | 0080-elements-1.js |
| makeKey | 2218 | 49 | — | 0080-elements-1.js |
| bindPress | 2270 | 25 | — | 0080-elements-1.js |
| openVarPop | 2298 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2311 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2317 | 1 | — | 0080-elements-1.js |
| symPage | 2321 | 23 | — | 0080-elements-1.js |
| symFindKey | 2346 | 1 | — | 0080-elements-1.js |
| openSymFind | 2347 | 14 | — | 0080-elements-1.js |
| symFields | 2363 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2381 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2427 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2450 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2451 | 12 | — | 0080-elements-1.js |
| setPage | 2463 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2476 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2489 | 9 | — | 0080-elements-1.js |
| progOn | 2509 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2510 | 4 | — | 0080-elements-1.js |
| progType | 2515 | 7 | — | 0080-elements-1.js |
| progInt | 2523 | 5 | — | 0080-elements-1.js |
| progParts | 2528 | 11 | — | 0080-elements-1.js |
| progBand | 2540 | 10 | progEl | 0080-elements-1.js |
| progSave | 2550 | 1 | — | 0080-elements-1.js |
| rpnClean | 2566 | 10 | — | 0080-elements-1.js |
| rpnItem | 2577 | 8 | — | 0080-elements-1.js |
| rpnLine | 2586 | 1 | — | 0080-elements-1.js |
| rpnFill | 2588 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2595 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2602 | 1 | — | 0080-elements-1.js |
| rpnSave | 2604 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2605 | 1 | — | 0080-elements-1.js |
| rpnKey | 2609 | 7 | — | 0080-elements-1.js |
| rpnArg | 2619 | 14 | — | 0080-elements-1.js |
| rpnWork | 2636 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2646 | 1 | — | 0080-elements-1.js |
| rpnTake | 2647 | 16 | — | 0080-elements-1.js |
| rpnOp | 2663 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2688 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2699 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2710 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2716 | 7 | — | 0080-elements-1.js |
| rpnShown | 2727 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2740 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2769 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2772 | 6 | — | 0080-elements-1.js |
| progRefresh | 2779 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2784 | 37 | — | 0080-elements-1.js |
| stepArrow | 2824 | 1 | — | 0080-elements-1.js |
| setExpr | 2859 | 5 | — | 0080-elements-1.js |
| nfOpts | 2868 | 1 | — | 0080-elements-1.js |
| tgt | 2872 | 1 | — | 0080-elements-1.js |
| boxed | 2872 | 1 | — | 0080-elements-1.js |
| targetChanged | 2875 | 1 | — | 0080-elements-1.js |
| boxSelected | 2877 | 1 | — | 0080-elements-1.js |
| stepOver | 2879 | 1 | — | 0080-elements-1.js |
| insert | 2880 | 41 | — | 0080-elements-1.js |
| naturalKey | 2926 | 17 | — | 0080-elements-1.js |
| naturalMove | 2945 | 11 | — | 0080-elements-1.js |
| mlOn | 2964 | 1 | — | 0080-elements-1.js |
| mlSetup | 2974 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3005 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3007 | 1 | — | 0080-elements-1.js |
| mlFromField | 3011 | 23 | — | 0080-elements-1.js |
| mlPlain | 3034 | 5 | — | 0080-elements-1.js |
| mlChanged | 3041 | 9 | — | 0080-elements-1.js |
| mlText | 3050 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3051 | 2 | — | 0080-elements-1.js |
| mlWords | 3054 | 5 | — | 0080-elements-1.js |
| mlInsert | 3060 | 15 | — | 0080-elements-1.js |
| mlAction | 3076 | 8 | — | 0080-elements-1.js |
| action | 3084 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3175 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3289 | 14 | — | 0080-elements-1.js |
| autosize | 3303 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3328 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3335 | 15 | — | 0080-elements-1.js |
| revealX | 3350 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3373 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3412 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3413 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3449 | 1 | — | 0086-key-modes.js |
| kmParen | 3451 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3457 | 5 | — | 0086-key-modes.js |
| kmBuild | 3462 | 12 | — | 0086-key-modes.js |
| firstModes | 3483 | 5 | — | 0086-key-modes.js |
| kmTitle | 3496 | 1 | — | 0086-key-modes.js |
| kmChoose | 3497 | 5 | — | 0086-key-modes.js |
| kmSet | 3502 | 5 | — | 0086-key-modes.js |
| kmSync | 3508 | 24 | — | 0086-key-modes.js |
| kmLeave | 3533 | 1 | — | 0086-key-modes.js |
| focusExpr | 3534 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3548 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3568 | 9 | — | 0090-elements-2.js |
| givenRead | 3584 | 61 | — | 0090-elements-2.js |
| stopped | 3646 | 1 | — | 0090-elements-2.js |
| partOnly | 3648 | 14 | — | 0090-elements-2.js |
| leftOver | 3663 | 4 | — | 0090-elements-2.js |
| normalizeField | 3670 | 7 | — | 0090-elements-2.js |
| draftNow | 3682 | 1 | — | 0090-elements-2.js |
| syncTyping | 3723 | 1 | — | 0090-elements-2.js |
| widthsNow | 3728 | 1 | — | 0090-elements-2.js |
| exprChanged | 3731 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3755 | 1 | — | 0090-elements-2.js |
| asRead | 3756 | 1 | — | 0090-elements-2.js |
| treeProblem | 3779 | 30 | — | 0090-elements-2.js |
| isOpen | 3810 | 1 | — | 0090-elements-2.js |
| updateMathView | 3814 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3847 | 9 | — | 0090-elements-2.js |
| mathMarks | 3859 | 9 | — | 0090-elements-2.js |
| naturalSource | 3874 | 8 | — | 0090-elements-2.js |
| revealAt | 3882 | 10 | — | 0090-elements-2.js |
| revealIn | 3893 | 5 | — | 0090-elements-2.js |
| inputNotes | 3944 | 72 | — | 0090-elements-2.js |
| withNotes | 4018 | 10 | — | 0090-elements-2.js |
| previewFor | 4030 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4055 | 9 | — | 0090-elements-2.js |
| previewRefs | 4067 | 9 | — | 0090-elements-2.js |
| stopPreview | 4078 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4079 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4118 | 17 | — | 0090-elements-2.js |
| resultOf | 4137 | 1 | — | 0090-elements-2.js |
| shownText | 4138 | 6 | — | 0090-elements-2.js |
| displayResult | 4144 | 7 | — | 0090-elements-2.js |
| typedAgain | 4155 | 5 | — | 0090-elements-2.js |
| copyResultText | 4160 | 5 | — | 0090-elements-2.js |
| latexOf | 4168 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4202 | 20 | — | 0090-elements-2.js |
| ungroupText | 4224 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4230 | 4 | — | 0090-elements-2.js |
| resultText | 4234 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4245 | 40 | — | 0090-elements-2.js |
| supText | 4298 | 1 | — | 0090-elements-2.js |
| topApprox | 4300 | 13 | — | 0090-elements-2.js |
| answerWords | 4316 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4324 | 1 | — | 0090-elements-2.js |
| solved | 4325 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4328 | 1 | — | 0090-elements-2.js |
| resultLines | 4338 | 7 | — | 0090-elements-2.js |
| hasUnits | 4346 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4354 | 7 | — | 0090-elements-2.js |
| numberNodes | 4364 | 41 | — | 0090-elements-2.js |
| plainInto | 4406 | 14 | — | 0090-elements-2.js |
| groupText | 4426 | 14 | — | 0090-elements-2.js |
| mathWords | 4444 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4508 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4539 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4576 | 13 | — | 0090-elements-2.js |
| showResult | 4590 | 9 | — | 0090-elements-2.js |
| nearFit | 4599 | 12 | — | 0090-elements-2.js |
| showOnly | 4611 | 20 | — | 0090-elements-2.js |
| showReply | 4631 | 1 | — | 0090-elements-2.js |
| fitLines | 4634 | 37 | — | 0090-elements-2.js |
| isMathWord | 4674 | 1 | — | 0090-elements-2.js |
| mathResult | 4677 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4892 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4893 | 6 | — | 0090-elements-2.js |
| argName | 4979 | 8 | — | 0090-elements-2.js |
| argNames | 4987 | 1 | — | 0090-elements-2.js |
| kindText | 4988 | 7 | — | 0090-elements-2.js |
| lineMessage | 4998 | 1 | — | 0090-elements-2.js |
| localMessage | 4999 | 1 | — | 0090-elements-2.js |
| engineMessage | 5000 | 16 | — | 0090-elements-2.js |
| sayable | 5024 | 1 | — | 0090-elements-2.js |
| POLE | 5025 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5026 | 1 | — | 0090-elements-2.js |
| typedCall | 5028 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5032 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5043 | 1 | — | 0100-giac-1.js |
| casKind | 5047 | 4 | — | 0100-giac-1.js |
| lateReply | 5051 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5053 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5066 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5067 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5077 | 7 | — | 0100-giac-1.js |
| casHint | 5085 | 13 | — | 0100-giac-1.js |
| casLoad | 5101 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5105 | 9 | — | 0100-giac-1.js |
| casFailText | 5116 | 1 | — | 0100-giac-1.js |
| casPlain | 5123 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5124 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5129 | 6 | — | 0100-giac-1.js |
| casChecks | 5138 | 1 | — | 0100-giac-1.js |
| casSame | 5139 | 1 | — | 0100-giac-1.js |
| casClose | 5139 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5140 | 1 | — | 0100-giac-1.js |
| casCheck | 5140 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5147 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5177 | 21 | — | 0100-giac-1.js |
| casAngled | 5203 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5209 | 16 | — | 0100-giac-1.js |
| casSigned | 5228 | 9 | — | 0100-giac-1.js |
| casTry | 5238 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5386 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5409 | 65 | — | 0100-giac-1.js |
| whyNone | 5475 | 6 | — | 0100-giac-1.js |
| topArgs | 5482 | 10 | — | 0100-giac-1.js |
| orderNote | 5494 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5497 | 1 | — | 0100-giac-1.js |
| engineForm | 5498 | 1 | — | 0100-giac-1.js |
| exactAgain | 5509 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5520 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5558 | 15 | — | 0100-giac-1.js |
| quantityName | 5573 | 1 | — | 0100-giac-1.js |
| dimText | 5575 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5587 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5597 | 11 | — | 0100-giac-1.js |
| targetOf | 5609 | 19 | — | 0100-giac-1.js |
| dimSum | 5629 | 1 | — | 0100-giac-1.js |
| powersOf | 5630 | 1 | — | 0100-giac-1.js |
| sourceOf | 5632 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5651 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5652 | 1 | — | 0100-giac-1.js |
| otherKind | 5653 | 1 | — | 0100-giac-1.js |
| nearKind | 5656 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5714 | 25 | — | 0100-giac-1.js |
| showPreview | 5747 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5757 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5758 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5759 | 39 | — | 0100-giac-1.js |
| inchHint | 5801 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5815 | 1 | — | 0100-giac-1.js |
| symbolNote | 5818 | 21 | — | 0100-giac-1.js |
| inNote | 5840 | 4 | — | 0100-giac-1.js |
| inchNote | 5844 | 10 | — | 0100-giac-1.js |
| cutMessage | 5855 | 6 | — | 0100-giac-1.js |
| STARTING | 5862 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5877 | 1 | — | 0100-giac-1.js |
| fieldStep | 5878 | 1 | — | 0100-giac-1.js |
| later | 5879 | 1 | — | 0100-giac-1.js |
| waits | 5880 | 1 | — | 0100-giac-1.js |
| commit | 5901 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5920 | 5 | — | 0100-giac-1.js |
| unanswered | 5927 | 7 | — | 0100-giac-1.js |
| exactCame | 5937 | 3 | — | 0100-giac-1.js |
| commitWork | 5940 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6225 | 1 | — | 0100-giac-1.js |
| keptStale | 6226 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6230 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6234 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6245 | 11 | — | 0100-giac-1.js |
| keepLine | 6256 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6297 | 20 | — | 0100-giac-1.js |
| releaseKept | 6319 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6352 | 1 | — | 0100-giac-1.js |
| keptCut | 6359 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6410 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6435 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6468 | 16 | — | 0100-giac-1.js |
| definitionKept | 6486 | 23 | — | 0100-giac-1.js |
| definitionMade | 6509 | 11 | — | 0100-giac-1.js |
| setInput | 6520 | 13 | — | 0100-giac-1.js |
| hasAns | 6539 | 1 | — | 0110-giac-2.js |
| ansResolved | 6540 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6561 | 7 | — | 0110-giac-2.js |
| announce | 6593 | 7 | — | 0110-giac-2.js |
| formBoxes | 6626 | 1 | — | 0110-giac-2.js |
| cfRow | 6628 | 1 | — | 0110-giac-2.js |
| cfCol | 6629 | 1 | — | 0110-giac-2.js |
| cfOp | 6630 | 1 | — | 0110-giac-2.js |
| cfBig | 6631 | 1 | — | 0110-giac-2.js |
| cfT | 6632 | 1 | — | 0110-giac-2.js |
| cfLbl | 6633 | 1 | — | 0110-giac-2.js |
| textWidth | 6733 | 1 | — | 0110-giac-2.js |
| cfTeX | 6735 | 1 | — | 0110-giac-2.js |
| renderTeX | 6736 | 4 | — | 0110-giac-2.js |
| scanBox | 6744 | 11 | — | 0110-giac-2.js |
| boxText | 6756 | 5 | — | 0110-giac-2.js |
| asUnknown | 6764 | 5 | — | 0110-giac-2.js |
| formUnknown | 6772 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6774 | 9 | — | 0110-giac-2.js |
| formVar | 6784 | 5 | — | 0110-giac-2.js |
| formValue | 6789 | 10 | — | 0110-giac-2.js |
| eqNames | 6800 | 4 | — | 0110-giac-2.js |
| countEq | 6804 | 1 | — | 0110-giac-2.js |
| formProblems | 6806 | 36 | — | 0110-giac-2.js |
| formMissing | 6843 | 9 | — | 0110-giac-2.js |
| openForm | 6853 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6976 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7038 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7062 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7112 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7116 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7151 | 7 | — | 0110-giac-2.js |
| showCellPos | 7158 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7163 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7192 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7202 | 1 | — | 0110-giac-2.js |
| buildEquations | 7203 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7237 | 2 | — | 0110-giac-2.js |
| removeEquation | 7239 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7250 | 6 | — | 0110-giac-2.js |
| eqSide | 7257 | 5 | — | 0110-giac-2.js |
| solveExpr | 7262 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7276 | 4 | — | 0110-giac-2.js |
| closeForm | 7280 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7292 | 4 | — | 0110-giac-2.js |
| focusBox | 7299 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7308 | 11 | — | 0110-giac-2.js |
| formEnter | 7322 | 17 | — | 0110-giac-2.js |
| formChanged | 7339 | 68 | — | 0110-giac-2.js |
| revealResult | 7411 | 14 | — | 0110-giac-2.js |
| formInsert | 7426 | 16 | — | 0110-giac-2.js |
| formCalculate | 7442 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7475 | 8 | — | 0110-giac-2.js |
| formRestore | 7483 | 8 | — | 0110-giac-2.js |
| formRemember | 7492 | 19 | — | 0110-giac-2.js |
| keepDraft | 7514 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7519 | 5 | — | 0110-giac-2.js |
| formStep | 7525 | 14 | — | 0110-giac-2.js |
| formClear | 7539 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7550 | 23 | — | 0110-giac-2.js |
| matrixCells | 7574 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7584 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7597 | 8 | — | 0110-giac-2.js |
| tableIn | 7614 | 18 | — | 0110-giac-2.js |
| splitRow | 7632 | 1 | — | 0110-giac-2.js |
| pasteValue | 7648 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7656 | 10 | — | 0110-giac-2.js |
| pastedValues | 7667 | 7 | — | 0110-giac-2.js |
| pastedCells | 7675 | 8 | — | 0110-giac-2.js |
| pasteText | 7685 | 6 | — | 0110-giac-2.js |
| clipApi | 7694 | 1 | — | 0110-giac-2.js |
| clipShow | 7697 | 4 | — | 0110-giac-2.js |
| clipLook | 7701 | 8 | — | 0110-giac-2.js |
| clipPaste | 7709 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7722 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7791 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7800 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7829 | 27 | — | 0110-giac-2.js |
| parseBlock | 7857 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7871 | 21 | — | 0110-giac-2.js |
| formPaste | 7892 | 28 | — | 0110-giac-2.js |
| splitTop | 7922 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7933 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7976 | 9 | — | 0110-giac-2.js |
| hasX | 7991 | 1 | — | 0110-giac-2.js |
| r6 | 7992 | 1 | — | 0110-giac-2.js |
| eqVars | 7993 | 4 | — | 0110-giac-2.js |
| formGraphable | 7997 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8017 | 12 | — | 0110-giac-2.js |
| around | 8029 | 1 | — | 0110-giac-2.js |
| pairText | 8031 | 1 | — | 0110-giac-2.js |
| formGraph | 8032 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8116 | 11 | — | 0120-giac-3.js |
| plotSystem | 8128 | 15 | — | 0120-giac-3.js |
| matrixRows | 8154 | 15 | — | 0120-giac-3.js |
| graphRoute | 8169 | 39 | — | 0120-giac-3.js |
| graphOf | 8208 | 23 | — | 0120-giac-3.js |
| graphLabel | 8232 | 2 | — | 0120-giac-3.js |
| plottable | 8239 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8251 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8268 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8275 | 1 | — | 0120-giac-3.js |
| beforeClose | 8277 | 4 | — | 0120-giac-3.js |
| selectBox | 8283 | 17 | — | 0120-giac-3.js |
| firstPart | 8302 | 1 | — | 0120-giac-3.js |
| referenceParts | 8316 | 1 | — | 0120-giac-3.js |
| referenceText | 8317 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8318 | 1 | — | 0120-giac-3.js |
| lineRefs | 8320 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8321 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8348 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8370 | 1 | — | 0120-giac-3.js |
| asValue | 8373 | 1 | — | 0120-giac-3.js |
| refsPut | 8375 | 23 | — | 0120-giac-3.js |
| putAns | 8404 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8415 | 1 | — | 0120-giac-3.js |
| isOwnName | 8426 | 1 | — | 0120-giac-3.js |
| ansApart | 8427 | 1 | — | 0120-giac-3.js |
| ansFixed | 8428 | 12 | — | 0120-giac-3.js |
| ansNot | 8440 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8455 | 1 | — | 0120-giac-3.js |
| hasConstant | 8488 | 4 | — | 0120-giac-3.js |
| madeFunction | 8493 | 1 | — | 0120-giac-3.js |
| rowValue | 8495 | 10 | — | 0120-giac-3.js |
| wrapValue | 8510 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8513 | 7 | — | 0120-giac-3.js |
| roundHowText | 8521 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8527 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8533 | 1 | — | 0120-giac-3.js |
| sureZeros | 8538 | 6 | — | 0120-giac-3.js |
| endsOf | 8545 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8549 | 1 | — | 0120-giac-3.js |
| farFrom | 8551 | 8 | — | 0120-giac-3.js |
| halfUlp | 8560 | 1 | — | 0120-giac-3.js |
| keptValue | 8568 | 11 | — | 0120-giac-3.js |
| applyUnc | 8581 | 1 | — | 0120-giac-3.js |
| settlePM | 8586 | 1 | — | 0120-giac-3.js |
| settleUnc | 8591 | 24 | — | 0120-giac-3.js |
| pmRight | 8632 | 1 | — | 0120-giac-3.js |
| lossKind | 8633 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8648 | 1 | — | 0120-giac-3.js |
| lossFound | 8652 | 18 | — | 0120-giac-3.js |
| settleLoss | 8672 | 35 | — | 0120-giac-3.js |
| lossPreview | 8709 | 6 | — | 0120-giac-3.js |
| decParts | 8717 | 1 | — | 0120-giac-3.js |
| sigDigits | 8719 | 1 | — | 0120-giac-3.js |
| roundSig | 8721 | 1 | — | 0120-giac-3.js |
| decAgree | 8723 | 1 | — | 0120-giac-3.js |
| curPrecision | 8725 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8729 | 1 | — | 0120-giac-3.js |
| ansBack | 8745 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8762 | 1 | — | 0120-giac-3.js |
| bigGet | 8768 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8771 | 1 | — | 0120-giac-3.js |
| bigTried | 8772 | 1 | — | 0120-giac-3.js |
| hpGet | 8773 | 1 | — | 0120-giac-3.js |
| selUnc | 8777 | 5 | — | 0120-giac-3.js |
| lineUsable | 8783 | 1 | — | 0120-giac-3.js |
| refApprox | 8785 | 7 | — | 0120-giac-3.js |
| refineRefs | 8796 | 36 | — | 0120-giac-3.js |
| askExact | 8842 | 8 | — | 0120-giac-3.js |
| askValue | 8850 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8866 | 23 | — | 0120-giac-3.js |
| knowSure | 8891 | 26 | — | 0120-giac-3.js |
| sureRefs | 8918 | 6 | — | 0120-giac-3.js |
| lineAgain | 8929 | 1 | — | 0120-giac-3.js |
| ungrouped | 8930 | 1 | — | 0120-giac-3.js |
| bigExact | 8931 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8972 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8984 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8990 | 4 | — | 0120-giac-3.js |
| insertResult | 8995 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9033 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9042 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9044 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9050 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9051 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9059 | 1 | — | 0120-giac-3.js |
| renderHistory | 9067 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9106 | 6 | — | 0120-giac-3.js |
| drawOlder | 9112 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9129 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9133 | 12 | — | 0120-giac-3.js |
| seenExpr | 9146 | 1 | — | 0120-giac-3.js |
| historyItem | 9148 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9213 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9239 | 16 | — | 0120-giac-3.js |
| oneItems | 9262 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9263 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9264 | 11 | — | 0120-giac-3.js |
| oneLines | 9275 | 19 | — | 0120-giac-3.js |
| edgeFade | 9296 | 6 | — | 0120-giac-3.js |
| fadeSel | 9306 | 1 | — | 0120-giac-3.js |
| fadesIn | 9307 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9320 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9333 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9367 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9389 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9390 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9398 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9433 | 1 | — | 0120-giac-3.js |
| historyMenu | 9434 | 93 | — | 0120-giac-3.js |
| functionOfX | 9529 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9538 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9553 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9612 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9622 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9634 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9649 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9654 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9667 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9669 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9682 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9685 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9706 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9712 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9713 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9720 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9750 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9751 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9755 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9773 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9891 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9939 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10129 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10194 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10229 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10250 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11364 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11378 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11381 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11387 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11388 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11405 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11409 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11410 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11422 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11432 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11494 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11534 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11667 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11704 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11711 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11712 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11724 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11725 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11726 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11727 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11733 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11762 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11769 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11781 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11790 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11806 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11860 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11901 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11910 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11919 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11928 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11938 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11954 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11962 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11968 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11984 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11988 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12000 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12001 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12003 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12006 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12012 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12028 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12029 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12031 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12038 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12059 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12070 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12081 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12104 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12114 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12124 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12131 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12139 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12140 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12189 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12193 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12205 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12259 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12271 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12289 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12290 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12291 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12291 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12291 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12295 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12306 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12307 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12313 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12330 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12337 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12348 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12356 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12384 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12386 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12400 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12415 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12448 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12462 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12469 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12470 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12488 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12493 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12656 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12667 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12685 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12694 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12715 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12721 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12742 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12748 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12758 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12773 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12806 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12811 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12850 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12878 | 4 | — | 0150-a-line-of-the.js |
| layers | 12882 | 17 | — | 0150-a-line-of-the.js |
| panel | 12901 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12946 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13021 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13052 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13069 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13120 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13150 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13177 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13182 | 14 | — | 0160-examples.js |
| runStarter | 13196 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13206 | 1 | — | 0160-examples.js |
| useExample | 13348 | 4 | — | 0160-examples.js |
| openExamples | 13352 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13388 | 8 | — | 0170-catalogs.js |
| readCatalog | 13403 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13469 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13477 | 7 | — | 0170-catalogs.js |
| catName | 13525 | 1 | — | 0170-catalogs.js |
| openCatalog | 13695 | 67 | — | 0170-catalogs.js |
| localName | 13767 | 8 | — | 0170-catalogs.js |
| catalogRow | 13775 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13815 | 6 | — | 0170-catalogs.js |
| argSep | 13823 | 1 | — | 0170-catalogs.js |
| syntaxText | 13824 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13835 | 4 | — | 0170-catalogs.js |
| useItem | 13839 | 5 | — | 0170-catalogs.js |
| unitText | 13882 | 5 | — | 0170-catalogs.js |
| loadSugData | 13887 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13894 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13922 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13938 | 15 | — | 0170-catalogs.js |
| unitsIn | 13955 | 14 | — | 0170-catalogs.js |
| unitNote | 13969 | 1 | — | 0170-catalogs.js |
| conversionChips | 14009 | 13 | — | 0170-catalogs.js |
| nameChips | 14024 | 40 | — | 0170-catalogs.js |
| ownChips | 14065 | 7 | — | 0170-catalogs.js |
| unitCategory | 14073 | 4 | — | 0170-catalogs.js |
| showSuggest | 14077 | 11 | — | 0170-catalogs.js |
| applySuggest | 14089 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14115 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14157 | 62 | — | 0170-catalogs.js |
| argContext | 14225 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14243 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14280 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14314 | 1 | — | 0180-plot.js |
| topParts | 14316 | 12 | — | 0180-plot.js |
| topEquals | 14329 | 9 | — | 0180-plot.js |
| polarText | 14339 | 1 | — | 0180-plot.js |
| lineItems | 14341 | 28 | — | 0180-plot.js |
| equal2dKey | 14373 | 1 | — | 0180-plot.js |
| equal2dFor | 14374 | 9 | — | 0180-plot.js |
| plotItems | 14383 | 7 | — | 0180-plot.js |
| itemDefines | 14393 | 1 | — | 0180-plot.js |
| boxKind | 14408 | 1 | — | 0180-plot.js |
| tRange | 14410 | 1 | — | 0180-plot.js |
| sampleCurve | 14412 | 28 | — | 0180-plot.js |
| marchCells | 14442 | 48 | — | 0180-plot.js |
| gridAxis | 14490 | 1 | — | 0180-plot.js |
| computeImplicit | 14492 | 50 | — | 0180-plot.js |
| implicitWindow | 14543 | 8 | — | 0180-plot.js |
| shownExpr | 14554 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14566 | 1 | — | 0190-sliders.js |
| fkLetters | 14569 | 4 | — | 0190-sliders.js |
| sliderLetters | 14573 | 10 | — | 0190-sliders.js |
| withSliders | 14584 | 4 | — | 0190-sliders.js |
| sliderOf | 14591 | 9 | — | 0190-sliders.js |
| sliderSet | 14600 | 5 | — | 0190-sliders.js |
| sliderValues | 14605 | 5 | — | 0190-sliders.js |
| sliderShown | 14610 | 1 | — | 0190-sliders.js |
| sliderBox | 14613 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14741 | 22 | — | 0190-sliders.js |
| sliderGif | 14765 | 39 | — | 0190-sliders.js |
| frameWithBand | 14805 | 12 | — | 0190-sliders.js |
| closedCurve | 14819 | 6 | — | 0190-sliders.js |
| selfCrossings | 14831 | 35 | — | 0190-sliders.js |
| crossesItself | 14866 | 40 | — | 0190-sliders.js |
| polarCover | 14915 | 42 | — | 0190-sliders.js |
| overlapShare | 14957 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14997 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15028 | 1 | — | 0190-sliders.js |
| curveValue | 15029 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15050 | 23 | — | 0190-sliders.js |
| computeCurves | 15073 | 12 | — | 0190-sliders.js |
| curvesBox | 15086 | 8 | — | 0190-sliders.js |
| drawCurves | 15094 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15114 | 10 | — | 0190-sliders.js |
| openPlot | 15124 | 213 | — | 0190-sliders.js |
| openPlotWith | 15345 | 30 | — | 0190-sliders.js |
| askEngine | 15380 | 4 | — | 0190-sliders.js |
| askNumber | 15389 | 4 | — | 0190-sliders.js |
| askText | 15395 | 1 | — | 0190-sliders.js |
| withoutC | 15399 | 8 | — | 0190-sliders.js |
| applyPending | 15408 | 45 | — | 0190-sliders.js |
| compute | 15467 | 100 | — | 0190-sliders.js |
| autoView | 15567 | 58 | — | 0190-sliders.js |
| ctlRoom | 15626 | 4 | — | 0190-sliders.js |
| withoutRoom | 15631 | 5 | — | 0190-sliders.js |
| gifRoom | 15637 | 5 | — | 0190-sliders.js |
| niceStep | 15642 | 6 | — | 0190-sliders.js |
| fmt | 15649 | 7 | — | 0190-sliders.js |
| gridValues | 15658 | 8 | — | 0190-sliders.js |
| viewOk | 15667 | 4 | — | 0190-sliders.js |
| draw | 15671 | 108 | — | 0190-sliders.js |
| gripX | 15781 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15782 | 28 | — | 0190-sliders.js |
| shortValue | 15812 | 10 | — | 0190-sliders.js |
| zoom | 15822 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15853 | 134 | — | 0190-sliders.js |
| showPoint | 15987 | 22 | — | 0190-sliders.js |
| setItems | 16010 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16042 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16090 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16091 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16096 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16115 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16119 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16120 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16135 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16164 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16178 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16203 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16266 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16271 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16272 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16274 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16278 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16290 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16304 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16310 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16319 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16345 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16363 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16387 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16399 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16408 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16411 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16413 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16421 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16441 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16464 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16472 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16474 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16488 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16514 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16516 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16522 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16544 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16546 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16566 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16589 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16595 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16603 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16625 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16656 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16662 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16672 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16704 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16724 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16726 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16736 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16754 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16762 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16771 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16801 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16813 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16826 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16828 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16833 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16839 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16840 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16842 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16843 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16850 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16860 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16868 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16920 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16941 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16946 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16954 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16969 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17001 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17070 | 65 | — | 0230-area.js |
| syncAreaBox | 17136 | 8 | — | 0230-area.js |
| setAreaOpen | 17146 | 11 | — | 0230-area.js |
| revToggled | 17159 | 11 | — | 0230-area.js |
| revFailed | 17178 | 6 | — | 0230-area.js |
| revLit | 17184 | 1 | — | 0230-area.js |
| revTo3d | 17185 | 25 | — | 0230-area.js |
| revHint | 17212 | 13 | — | 0230-area.js |
| revReady | 17227 | 7 | — | 0230-area.js |
| buildShapes | 17238 | 27 | — | 0230-area.js |
| buildShapes2d | 17265 | 1 | — | 0230-area.js |
| drawShape2d | 17268 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17280 | 23 | — | 0230-area.js |
| areaG | 17303 | 1 | — | 0230-area.js |
| areaTyped | 17307 | 1 | — | 0230-area.js |
| areaPairChanged | 17308 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17380 | 16 | — | 0230-area.js |
| findCrossings | 17400 | 52 | — | 0230-area.js |
| crossingsOver | 17455 | 12 | — | 0230-area.js |
| placeDigits | 17470 | 1 | — | 0230-area.js |
| short | 17471 | 1 | — | 0230-area.js |
| splitRoots | 17473 | 8 | — | 0230-area.js |
| computeArea | 17484 | 12 | — | 0230-area.js |
| areaNotDrawn | 17497 | 10 | — | 0230-area.js |
| areaKey | 17508 | 4 | — | 0230-area.js |
| showAreaMode | 17512 | 7 | — | 0230-area.js |
| setAreaMode | 17519 | 11 | — | 0230-area.js |
| revealArea | 17531 | 9 | — | 0230-area.js |
| computeAreaOnly | 17541 | 95 | — | 0230-area.js |
| seriesY | 17638 | 11 | — | 0230-area.js |
| drawArea | 17649 | 88 | — | 0230-area.js |
| fmtK | 17738 | 5 | — | 0230-area.js |
| revState | 17744 | 4 | — | 0230-area.js |
| revUndoable | 17748 | 12 | — | 0230-area.js |
| revRestore | 17760 | 7 | — | 0230-area.js |
| revOpen | 17768 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17787 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17788 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17790 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17795 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17807 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17810 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17823 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17838 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17887 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17894 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17901 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17912 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17935 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17956 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17970 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17980 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17984 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18039 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18041 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18187 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18214 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18305 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18451 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18483 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18496 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18512 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18513 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18515 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18527 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18540 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18547 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18551 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18562 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18768 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18785 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18951 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18969 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18972 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18996 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19016 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19023 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19048 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19061 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19127 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19240 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19275 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19288 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19318 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19340 | 1 | — | 0260-volume.js |
| shapeTo3d | 19342 | 7 | — | 0260-volume.js |
| buildVolume3d | 19349 | 146 | — | 0260-volume.js |
| volumeAuto | 19497 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19509 | 7 | — | 0260-volume.js |
| drawSphere | 19518 | 26 | — | 0260-volume.js |
| clearVolume | 19545 | 8 | — | 0260-volume.js |
| setVolumeShade | 19555 | 15 | — | 0260-volume.js |
| solidNow | 19578 | 7 | — | 0260-volume.js |
| showSolidValues | 19585 | 17 | — | 0260-volume.js |
| solidRefresh | 19603 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19608 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19615 | 30 | — | 0260-volume.js |
| volumeSetup | 19646 | 10 | — | 0260-volume.js |
| realRegion | 19666 | 10 | — | 0260-volume.js |
| findRealRegion | 19676 | 58 | — | 0260-volume.js |
| signChanges | 19735 | 9 | — | 0260-volume.js |
| polar | 19744 | 1 | — | 0260-volume.js |
| regionExpr | 19747 | 6 | — | 0260-volume.js |
| regionNumeric | 19755 | 10 | — | 0260-volume.js |
| regionDigits | 19766 | 1 | — | 0260-volume.js |
| regionExact | 19772 | 1 | — | 0260-volume.js |
| regionIntegral | 19775 | 8 | — | 0260-volume.js |
| aboutValue | 19784 | 1 | — | 0260-volume.js |
| computeVolume | 19787 | 32 | — | 0260-volume.js |
| encOffer | 19822 | 9 | — | 0260-volume.js |
| computeSurface | 19833 | 71 | — | 0260-volume.js |
| encD | 19927 | 1 | — | 0260-volume.js |
| encGrid | 19929 | 5 | — | 0260-volume.js |
| encParts | 19935 | 22 | — | 0260-volume.js |
| encEdge | 19959 | 14 | — | 0260-volume.js |
| nearSimples | 19974 | 12 | — | 0260-volume.js |
| nearSimple | 19986 | 1 | — | 0260-volume.js |
| shiftSq | 19988 | 1 | — | 0260-volume.js |
| encValues | 19990 | 1 | — | 0260-volume.js |
| encRound | 19992 | 39 | — | 0260-volume.js |
| encRect | 20033 | 33 | — | 0260-volume.js |
| encSum | 20068 | 28 | — | 0260-volume.js |
| encNumeric | 20098 | 6 | — | 0260-volume.js |
| encText | 20105 | 12 | — | 0260-volume.js |
| encExpr | 20119 | 13 | — | 0260-volume.js |
| encIntegral | 20134 | 20 | — | 0260-volume.js |
| encRegion | 20157 | 34 | — | 0260-volume.js |
| computeEnclosed | 20192 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20282 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20283 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20296 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20308 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20329 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20331 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20431 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20504 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20521 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20521 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20523 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20531 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20546 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20554 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20560 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20595 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20605 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20617 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20701 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20707 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20716 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20795 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20797 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20806 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20831 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20862 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20928 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20948 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20961 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20972 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20973 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20979 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21037 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21038 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21038 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21039 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21040 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21041 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21042 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21079 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21093 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21094 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21100 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21124 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21133 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21168 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21175 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21178 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21185 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21203 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21210 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21238 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21244 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21245 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21435 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21448 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21498 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21506 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21522 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21556 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21574 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21575 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21582 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21588 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21600 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21605 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21620 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21639 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21660 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21710 | 10 | — | 0290-3d-plot-1.js |
| labText | 21721 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21724 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21725 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21736 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21751 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21756 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21775 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21790 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21819 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21821 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21823 | 1 | — | 0290-3d-plot-1.js |
| digits | 21825 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21835 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21839 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21846 | 29 | — | 0290-3d-plot-1.js |
| digText | 21876 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21885 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21887 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21889 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21893 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21905 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21985 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21994 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22010 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22017 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22192 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22219 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22248 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22269 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22281 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22294 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22307 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22365 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22368 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22397 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22475 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22506 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22547 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22592 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22599 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22605 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22614 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22619 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22625 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22626 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22627 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22631 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22632 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22633 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22641 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22693 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22717 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22774 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22804 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22837 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22861 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22868 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22927 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22934 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23145 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23164 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23207 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23210 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23211 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23213 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23217 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23223 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23338 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23387 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23407 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23542 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23555 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23612 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23733 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23898 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23941 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24142 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24163 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24165 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24176 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24195 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24226 | 1 | — | 0310-3d-plot-3.js |
| pp | 24228 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24231 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24238 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24248 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24255 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24293 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24333 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24341 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24348 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24378 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24380 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24387 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24404 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24418 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24493 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24608 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24678 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24707 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24760 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24785 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24844 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24856 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25108 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25112 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25901 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25914 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25935 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25966 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26186 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26187 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26189 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26198 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26199 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26203 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26211 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26212 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26218 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26229 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26230 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26243 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26276 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26290 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26310 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26333 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26357 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26377 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26394 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26399 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26405 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26419 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26420 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26445 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26471 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26485 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26509 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26522 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26549 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27093 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27099 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27103 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27104 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27105 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27111 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27130 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27188 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27192 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27198 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27206 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27219 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27424 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27481 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27484 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27487 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27488 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27489 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27515 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27522 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27534 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27543 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27563 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27586 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27592 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27596 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27615 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27653 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27697 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27731 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27733 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27734 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27740 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27742 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27754 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27767 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27779 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27790 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27809 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27822 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27844 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27851 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27863 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27868 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27913 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27941 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27956 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28004 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28252 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28277 | 14 | — | 0380-user-definitions.js |
| noteNames | 28292 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28311 | 8 | — | 0380-user-definitions.js |
| noArgument | 28320 | 1 | — | 0380-user-definitions.js |
| savedForm | 28322 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28327 | 30 | — | 0380-user-definitions.js |
| renameDef | 28361 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28372 | 5 | — | 0380-user-definitions.js |
| defsNow | 28422 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28428 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28444 | 1 | — | 0380-user-definitions.js |
| openDefs | 28445 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28600 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28608 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28627 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28662 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28673 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28674 | 5 | — | 0400-history-search-selection.js |
| againFor | 28682 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28689 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28696 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28706 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28710 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28758 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28770 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28791 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28803 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28816 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28829 | 1 | — | 0400-history-search-selection.js |
| selParts | 28833 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28842 | 46 | — | 0400-history-search-selection.js |
| selKey | 28893 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28894 | 26 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28921 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 28950 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28958 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28987 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28994 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29008 | 15 | — | 0400-history-search-selection.js |
| putSum | 29024 | 37 | — | 0400-history-search-selection.js |
| selMore | 29061 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29099 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29104 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29116 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29117 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29133 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29142 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29180 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29194 | 7 | — | 0410-memory-keys.js |
| showMemory | 29201 | 12 | — | 0410-memory-keys.js |
| memOp | 29219 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29239 | 1 | — | 0410-memory-keys.js |
| memRecall | 29248 | 3 | — | 0410-memory-keys.js |
| memAdd | 29253 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29327 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29332 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29347 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29365 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29380 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29397 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29402 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29419 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29429 | 5 | — | 0420-what-is-new.js |
| CARDS | 29436 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29447 | 5 | — | 0420-what-is-new.js |
| closeNews | 29454 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29455 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29499 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29522 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29523 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29526 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29537 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29539 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29567 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29573 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29581 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29586 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29595 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29645 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29647 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29663 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29673 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29683 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29691 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29693 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29714 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29736 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29754 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29763 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29780 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29783 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29789 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29798 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29808 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29819 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29844 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29848 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29855 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29876 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29877 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29891 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29897 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29903 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29918 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30022 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30029 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30057 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30063 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30072 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30079 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30086 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30092 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30097 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30102 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30103 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30104 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30113 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30118 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30129 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30136 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30160 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30163 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30177 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30178 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30187 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30218 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30228 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30233 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30236 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30239 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30243 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30254 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30273 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30527 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30544 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30546 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30554 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30558 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30565 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30574 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30581 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30588 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30611 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30612 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30616 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30628 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30642 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30704 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30737 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30824 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30841 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30846 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30852 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30890 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30892 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30894 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30897 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30904 | 1 | — | 0440-everyday-calculations.js |
| grown | 30907 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30912 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31026 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31028 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31068 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31075 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31077 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31078 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31080 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31080 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31082 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31084 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31087 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31091 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31091 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31093 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31094 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31097 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31099 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31112 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31116 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31117 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31121 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31181 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31189 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31196 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31211 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31275 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31374 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31448 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31499 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31576 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31620 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31630 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31692 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31699 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31701 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31721 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31722 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31723 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31725 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31728 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31729 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31775 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31790 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31794 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31800 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31806 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31853 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31869 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31871 | 5 | — | 0460-statistics-1.js |
| statNum | 31877 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31892 | 5 | — | 0460-statistics-1.js |
| statVal | 31901 | 4 | — | 0460-statistics-1.js |
| statPlain | 31913 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31924 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31936 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31948 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31961 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31968 | 4 | — | 0460-statistics-1.js |
| statMedian | 31978 | 1 | — | 0460-statistics-1.js |
| statSum | 31982 | 5 | — | 0460-statistics-1.js |
| statDevs | 31989 | 4 | — | 0460-statistics-1.js |
| statOne | 31994 | 17 | — | 0460-statistics-1.js |
| allSame | 32014 | 1 | — | 0460-statistics-1.js |
| statLine | 32017 | 17 | — | 0460-statistics-1.js |
| statR2 | 32037 | 9 | — | 0460-statistics-1.js |
| statModels | 32047 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32172 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32186 | 1 | — | 0460-statistics-1.js |
| notePut | 32187 | 1 | — | 0460-statistics-1.js |
| noteSum | 32188 | 1 | — | 0460-statistics-1.js |
| cellPut | 32191 | 1 | — | 0460-statistics-1.js |
| cellSum | 32192 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32193 | 21 | — | 0460-statistics-1.js |
| slipKey | 32242 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32244 | 155 | — | 0460-statistics-1.js |
| importDecode | 32416 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32434 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32455 | 7 | — | 0460-statistics-1.js |
| importParse | 32463 | 33 | — | 0460-statistics-1.js |
| importFailText | 32496 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32510 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32525 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32601 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32625 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32631 | 2 | — | 0460-statistics-1.js |
| noteWord | 32635 | 1 | — | 0460-statistics-1.js |
| noteUses | 32637 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32651 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33364 | 9 | — | 0470-statistics-2.js |
| DISTS | 33374 | 7 | — | 0470-statistics-2.js |
| distCheck | 33383 | 7 | — | 0470-statistics-2.js |
| distPdf | 33391 | 14 | — | 0470-statistics-2.js |
| distMoments | 33426 | 7 | — | 0470-statistics-2.js |
| distRange | 33433 | 8 | — | 0470-statistics-2.js |
| distExpr | 33447 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33462 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33482 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33525 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33553 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33569 | 8 | — | 0470-statistics-2.js |
| tickNum | 33577 | 1 | — | 0470-statistics-2.js |
| binStep | 33581 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33592 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33594 | 1 | — | 0470-statistics-2.js |
| statsNow | 33600 | 1 | — | 0470-statistics-2.js |
| statsWith | 33607 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33619 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33642 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33656 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34412 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34418 | 5 | — | 0470-statistics-2.js |
| unitKind | 34436 | 1 | — | 0470-statistics-2.js |
| convUnits | 34439 | 1 | — | 0470-statistics-2.js |
| unitShort | 34441 | 1 | — | 0470-statistics-2.js |
| unitName | 34443 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34445 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34446 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34448 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34450 | 4 | — | 0470-statistics-2.js |
| plainText | 34460 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34462 | 6 | — | 0470-statistics-2.js |
| currencySign | 34469 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34476 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34482 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34484 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34487 | 1 | — | 0470-statistics-2.js |
| unitParts | 34489 | 13 | — | 0470-statistics-2.js |
| unitWords | 34503 | 1 | — | 0470-statistics-2.js |
| unitFind | 34505 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34527 | 33 | — | 0470-statistics-2.js |
| openConverter | 34562 | 5 | — | 0470-statistics-2.js |
| convertPane | 34574 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34581 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35045 | 7 | — | 0480-tools-1.js |
| toolTexts | 35057 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35070 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35079 | 4 | — | 0480-tools-1.js |
| toolMoment | 35088 | 1 | — | 0480-tools-1.js |
| toolCopy | 35089 | 1 | — | 0480-tools-1.js |
| toolKeep | 35090 | 1 | — | 0480-tools-1.js |
| toolMemo | 35092 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35093 | 1 | — | 0480-tools-1.js |
| itApi | 35094 | 8 | — | 0480-tools-1.js |
| loadCAD | 35103 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35109 | 4 | — | 0480-tools-1.js |
| cadApi | 35113 | 12 | — | 0480-tools-1.js |
| openCAD | 35125 | 4 | — | 0480-tools-1.js |
| pickCad | 35131 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35156 | 8 | — | 0480-tools-1.js |
| cadArrived | 35164 | 26 | — | 0480-tools-1.js |
| loadAR | 35191 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35194 | 4 | — | 0480-tools-1.js |
| arApi | 35200 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35207 | 3 | — | 0480-tools-1.js |
| loadTech | 35213 | 4 | — | 0480-tools-1.js |
| jsonOf | 35217 | 1 | — | 0480-tools-1.js |
| techApi | 35218 | 23 | — | 0480-tools-1.js |
| openTech | 35241 | 3 | — | 0480-tools-1.js |
| openToolLine | 35245 | 1 | — | 0480-tools-1.js |
| itKindOf | 35250 | 17 | — | 0480-tools-1.js |
| itWork | 35267 | 4 | — | 0480-tools-1.js |
| itPreview | 35272 | 8 | — | 0480-tools-1.js |
| itCommit | 35281 | 13 | — | 0480-tools-1.js |
| updateItBand | 35297 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35313 | 3 | — | 0480-tools-1.js |
| useTool | 35316 | 12 | — | 0480-tools-1.js |
| toolRow | 35328 | 5 | — | 0480-tools-1.js |
| openTools | 35334 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35404 | 2 | — | 0480-tools-1.js |
| PV | 35407 | 23 | — | 0480-tools-1.js |
| PHYS | 35432 | 146 | — | 0480-tools-1.js |
| typedSig | 35580 | 8 | — | 0480-tools-1.js |
| sigRound | 35592 | 17 | — | 0480-tools-1.js |
| unitShow | 35610 | 1 | — | 0480-tools-1.js |
| supNum | 35611 | 1 | — | 0480-tools-1.js |
| unitDim | 35614 | 8 | — | 0480-tools-1.js |
| closedExpr | 35625 | 1 | — | 0480-tools-1.js |
| physValue | 35626 | 16 | — | 0480-tools-1.js |
| physParse | 35643 | 6 | — | 0480-tools-1.js |
| physAsk | 35662 | 1 | — | 0480-tools-1.js |
| physGate | 35664 | 25 | — | 0480-tools-1.js |
| physSolve | 35689 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35741 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35938 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35939 | 1 | — | 0480-tools-1.js |
| prRng | 35942 | 5 | — | 0480-tools-1.js |
| prGcd | 35947 | 1 | — | 0480-tools-1.js |
| prQ | 35948 | 1 | — | 0480-tools-1.js |
| prQtext | 35949 | 1 | — | 0480-tools-1.js |
| prPoly | 35952 | 9 | — | 0480-tools-1.js |
| prMake | 35962 | 75 | — | 0480-tools-1.js |
| prSteps | 36038 | 1 | — | 0480-tools-1.js |
| prAsk | 36039 | 6 | — | 0480-tools-1.js |
| prAnswer | 36046 | 8 | — | 0480-tools-1.js |
| prParts | 36055 | 7 | — | 0480-tools-1.js |
| prJudge | 36063 | 23 | — | 0480-tools-1.js |
| prHint | 36087 | 11 | — | 0480-tools-1.js |
| prRedo | 36098 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36099 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36100 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36104 | 2 | — | 0480-tools-1.js |
| prIsIT | 36106 | 1 | — | 0480-tools-1.js |
| prSub | 36107 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36108 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36109 | 76 | — | 0480-tools-1.js |
| prAskIT | 36185 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36211 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36223 | 18 | — | 0480-tools-1.js |
| prHintIT | 36242 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36270 | 32 | — | 0480-tools-1.js |
| itGoName | 36418 | 6 | — | 0490-tools-2.js |
| itGo | 36424 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36429 | 23 | — | 0490-tools-2.js |
| openITIndex | 36452 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36466 | 13 | — | 0490-tools-2.js |
| prPrint | 36479 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36489 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36599 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36683 | 1 | — | 0490-tools-2.js |
| cardOf | 36692 | 1 | — | 0490-tools-2.js |
| levelName | 36693 | 1 | — | 0490-tools-2.js |
| openLearn | 36694 | 31 | — | 0490-tools-2.js |
| cardGraph | 36726 | 37 | — | 0490-tools-2.js |
| cardExample | 36767 | 18 | — | 0490-tools-2.js |
| cardSection | 36785 | 1 | — | 0490-tools-2.js |
| symLearned | 36802 | 1 | — | 0490-tools-2.js |
| symDictInto | 36803 | 25 | — | 0490-tools-2.js |
| symExample | 36832 | 7 | — | 0490-tools-2.js |
| symSlider | 36840 | 28 | — | 0490-tools-2.js |
| openSymCard | 36869 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36896 | 33 | — | 0490-tools-2.js |
| openCard | 36930 | 35 | — | 0490-tools-2.js |
| autoArgs | 36966 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36967 | 27 | — | 0490-tools-2.js |
| keyWhere | 36998 | 8 | — | 0490-tools-2.js |
| howShown | 37006 | 1 | — | 0490-tools-2.js |
| howGo | 37007 | 1 | — | 0490-tools-2.js |
| howRow | 37008 | 9 | — | 0490-tools-2.js |
| cardForLine | 37018 | 24 | — | 0490-tools-2.js |
| cardKeys | 37043 | 1 | — | 0490-tools-2.js |
| cardHow | 37048 | 7 | — | 0490-tools-2.js |
| lsE | 37056 | 1 | — | 0490-tools-2.js |
| lsS | 37057 | 1 | — | 0490-tools-2.js |
| ownText | 37059 | 1 | — | 0490-tools-2.js |
| lessonFill | 37070 | 10 | — | 0490-tools-2.js |
| prHow | 37082 | 1 | — | 0490-tools-2.js |
| unitSheet | 37085 | 10 | — | 0490-tools-2.js |
| newestLine | 37098 | 1 | — | 0490-tools-2.js |
| openToolId | 37099 | 1 | — | 0490-tools-2.js |
| open3dTry | 37101 | 7 | — | 0490-tools-2.js |
| needLine | 37108 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37109 | 36 | — | 0490-tools-2.js |
| openAppCard | 37145 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37164 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37169 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37177 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37187 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37221 | 8 | — | 0500-lists.js |
| openLists | 37229 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37253 | 2 | — | 0510-result-actions.js |
| copyActs | 37255 | 1 | — | 0510-result-actions.js |
| valueSheet | 37256 | 6 | — | 0510-result-actions.js |
| resultSheet | 37270 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37283 | 7 | — | 0510-result-actions.js |
| keepResult | 37298 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37308 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37489 | 24 | — | 0520-settings.js |
| openSettings | 37513 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37722 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37764 | 1 | — | 0520-settings.js |
| updateChips | 37765 | 12 | — | 0520-settings.js |
| fitBar | 37785 | 6 | — | 0520-settings.js |
| fitEntry | 37810 | 33 | — | 0520-settings.js |
| fieldInSight | 37845 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37855 | 10 | — | 0520-settings.js |
| precisionOther | 37866 | 6 | — | 0520-settings.js |
| cycle | 37872 | 7 | — | 0520-settings.js |
| quickNow | 37883 | 1 | — | 0520-settings.js |
| quickSheet | 37884 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37906 | 6 | — | 0520-settings.js |
| saveSettings | 37917 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37935 | 5 | — | 0530-about.js |
| shareApp | 37941 | 6 | — | 0530-about.js |
| sendFeedback | 37949 | 9 | — | 0530-about.js |
| openAbout | 37958 | 53 | — | 0530-about.js |
| loadLicenses | 38012 | 10 | — | 0530-about.js |
| openLicenses | 38022 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38051 | 1 | — | 0540-pro.js |
| proPrompt | 38057 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38094 | 5 | — | 0540-pro.js |
| openTerms | 38102 | 1 | — | 0540-pro.js |
| cautionLine | 38108 | 4 | — | 0540-pro.js |
| joinSentences | 38113 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38118 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38130 | 1 | — | 0540-pro.js |
| PRO_LINE | 38132 | 24 | — | 0540-pro.js |
| PRO_INFO | 38157 | 32 | — | 0540-pro.js |
| proFeatures | 38193 | 7 | — | 0540-pro.js |
| proIco | 38223 | 6 | — | 0540-pro.js |
| freeFeatures | 38230 | 6 | — | 0540-pro.js |
| openPro | 38236 | 7 | — | 0540-pro.js |
| proStrip | 38247 | 18 | — | 0540-pro.js |
| fillPro | 38265 | 78 | — | 0540-pro.js |
| buyPro | 38343 | 4 | — | 0540-pro.js |
| restorePro | 38347 | 5 | — | 0540-pro.js |
| proChanged | 38353 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38369 | 30 | — | 0550-export.js |
| plainNumber | 38404 | 4 | — | 0550-export.js |
| clearHistImport | 38416 | 4 | histImport | 0550-export.js |
| importHistory | 38420 | 6 | histImport | 0550-export.js |
| csvContext | 38441 | 6 | — | 0550-export.js |
| readContext | 38447 | 13 | — | 0550-export.js |
| mapSnapshot | 38460 | 1 | — | 0550-export.js |
| fitFormOk | 38465 | 1 | — | 0550-export.js |
| histArith | 38466 | 1 | — | 0550-export.js |
| histValueOk | 38467 | 1 | — | 0550-export.js |
| saysExact | 38470 | 1 | — | 0550-export.js |
| keptValueOk | 38471 | 1 | — | 0550-export.js |
| histDec | 38479 | 1 | — | 0550-export.js |
| histValueCell | 38498 | 1 | — | 0550-export.js |
| histSolFits | 38501 | 9 | — | 0550-export.js |
| histValueFits | 38513 | 21 | — | 0550-export.js |
| histToolFromFile | 38538 | 15 | — | 0550-export.js |
| exprForm | 38557 | 1 | — | 0550-export.js |
| histKeyExpr | 38558 | 1 | — | 0550-export.js |
| histFromComma | 38560 | 7 | — | 0550-export.js |
| histFromFile | 38571 | 6 | — | 0550-export.js |
| histExprFromFile | 38580 | 4 | — | 0550-export.js |
| histMinute | 38586 | 1 | — | 0550-export.js |
| histFileSame | 38599 | 23 | — | 0550-export.js |
| histAnswerKey | 38625 | 6 | — | 0550-export.js |
| histSameLine | 38634 | 2 | — | 0550-export.js |
| renumberRead | 38640 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38655 | 6 | — | 0550-export.js |
| parseHistoryFile | 38662 | 102 | — | 0550-export.js |
| histCsvKey | 38790 | 1 | — | 0550-export.js |
| readHistoryFile | 38799 | 85 | histPinned | 0550-export.js |
| historyFileText | 38888 | 1 | — | 0550-export.js |
| exportHistory | 38891 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38915 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38920 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38928 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38938 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38944 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38953 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38971 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39001 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39024 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39036 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39047 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39088 | 7 | — | 0570-back-pause.js |
| resetKeys | 39099 | 5 | — | 0570-back-pause.js |
| resetSheet | 39104 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39129 | 12 | — | 0570-back-pause.js |
| undoReady | 39143 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39147 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39149 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39152 | 7 | — | 0570-back-pause.js |
| resetAll | 39159 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39189 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39198 | 23 | — | 0570-back-pause.js |
| defsOf | 39221 | 1 | — | 0570-back-pause.js |
| namesGone | 39223 | 10 | — | 0570-back-pause.js |
| putBackLater | 39236 | 7 | — | 0570-back-pause.js |
| lostSheet | 39245 | 10 | — | 0570-back-pause.js |
| resetUndo | 39255 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39316 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39325 | 4 | — | 0570-back-pause.js |
| plainObj | 39329 | 1 | — | 0570-back-pause.js |
| keptInner | 39331 | 1 | — | 0570-back-pause.js |
| nameOk | 39333 | 1 | — | 0570-back-pause.js |
| textOk | 39334 | 1 | — | 0570-back-pause.js |
| defVarOk | 39335 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39336 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39339 | 2 | — | 0570-back-pause.js |
| backupValue | 39342 | 57 | — | 0570-back-pause.js |
| backupCheck | 39402 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39451 | 4 | — | 0570-back-pause.js |
| utf8Size | 39476 | 10 | — | 0570-back-pause.js |
| megabytes | 39486 | 1 | — | 0570-back-pause.js |
| groupedInt | 39487 | 1 | — | 0570-back-pause.js |
| backupOver | 39489 | 35 | — | 0570-back-pause.js |
| backupData | 39525 | 24 | — | 0570-back-pause.js |
| backupExport | 39549 | 31 | — | 0570-back-pause.js |
| backupSaved | 39581 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39595 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39613 | 13 | — | 0570-back-pause.js |
| backupArrived | 39627 | 7 | — | 0570-back-pause.js |
| backupSheet | 39635 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39665 | 1 | — | 0570-back-pause.js |
| defineEach | 39667 | 13 | — | 0570-back-pause.js |
| backupApply | 39680 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39731 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39732 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39765 | 3 | — | 0580-boot.js |
| activeSkin | 39768 | 1 | — | 0580-boot.js |
| skinFace | 39770 | 6 | — | 0580-boot.js |
| openSettingAt | 39777 | 8 | — | 0580-boot.js |
| openThemes | 39786 | 5 | — | 0580-boot.js |
| closeSkinTip | 39796 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39797 | 21 | skinTip | 0580-boot.js |
| tellBars | 39821 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39831 | 7 | — | 0580-boot.js |
| addKeyHint | 39839 | 4 | — | 0580-boot.js |
| syncKeyHints | 39843 | 6 | — | 0580-boot.js |
| fitKeyHints | 39851 | 13 | — | 0580-boot.js |
| applyTheme | 39865 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39896 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39921 | 18 | — | 0580-boot.js |
| chooseLanguage | 39942 | 5 | — | 0580-boot.js |
| langAutoLabel | 39948 | 5 | — | 0580-boot.js |
| langAutoNote | 39953 | 1 | — | 0580-boot.js |
| setLanguage | 39954 | 27 | — | 0580-boot.js |
| laterScript | 40010 | 23 | — | 0580-boot.js |
| holdTaps | 40035 | 18 | — | 0580-boot.js |
| readKatex | 40054 | 19 | — | 0580-boot.js |
| wordsMoved | 40077 | 7 | — | 0580-boot.js |
| afterStart | 40084 | 1 | — | 0580-boot.js |
| boot | 40085 | 38 | — | 0580-boot.js |
| startEngine | 40125 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40127 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40174 | 7 | — | 0580-boot.js |
