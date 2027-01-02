# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,145、ページの関数の一番上の関数 1,843、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25087 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33594 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32589 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26522 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5937 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34519 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30211 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24831 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27977 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15111 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37451 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18537 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27192 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23916 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9936 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21220 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35679 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22909 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21992 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18760 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12481 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23708 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32182 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28418 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19324 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35370 | 146 | tools | 0480-tools-1.js |
| revShells | 18016 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18280 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5235 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15831 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12651 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1908 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1729 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11677 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1915 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2425 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28599 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9063 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28742 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32461 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1912 | 63 | 2 | keepLine, releaseKept |
| histSel | 1889 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1917 | 8 | 2 | liveCell, liveCellOff |
| page | 2193 | 8 | 2 | setPage, settingsChanged |
| sugData | 13842 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1891 | 5 | 2 | memAdd, memOp |
| backupTip | 39668 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1889 | 4 | 2 | closeNews, showNews |
| fromBand | 1918 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5859 | 4 | 2 | commit, commitWork |
| stopping | 5859 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39733 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1917 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3677 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5859 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13163 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13842 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38351 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38973 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3677 | 13 | 1 | tryEngine |
| ansNos | 1747 | 10 | 1 | setAnsNos |
| PRO | 1287 | 6 | 1 | proChanged |
| dualKeys | 2425 | 6 | 1 | applyDualKeys |
| rpnKeys | 2380 | 5 | 1 | buildKeypad |
| digitsSeen | 29620 | 4 | 1 | digitsMark |
| histQuery | 1889 | 3 | 1 | closeHistSearch |
| histReveal | 1921 | 3 | 1 | revealHistLine |
| histTouching | 1931 | 3 | 1 | histTouchEnd |
| pinch | 2042 | 3 | 1 | bindPinch |
| engineName | 37863 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2539 | 2 | 1 | progBand |
| rpnEl | 2739 | 2 | 1 | rpnPaint |
| previewTimer | 3677 | 2 | 1 | exprChanged |
| busyTimer | 5859 | 2 | 1 | commitWork |
| flashTimer | 6230 | 2 | 1 | flashRecorded |
| iRad | 16246 | 2 | 1 | computeCurveSolid |
| engineError | 37863 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1915 | 1 | 1 | insertResult |
| liveRes | 1916 | 1 | 1 | showPreview |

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
| autosize | 3303 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3325 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3332 | 15 | — | 0080-elements-1.js |
| revealX | 3347 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3370 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3409 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3410 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3446 | 1 | — | 0086-key-modes.js |
| kmParen | 3448 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3454 | 5 | — | 0086-key-modes.js |
| kmBuild | 3459 | 12 | — | 0086-key-modes.js |
| firstModes | 3480 | 5 | — | 0086-key-modes.js |
| kmTitle | 3493 | 1 | — | 0086-key-modes.js |
| kmChoose | 3494 | 5 | — | 0086-key-modes.js |
| kmSet | 3499 | 5 | — | 0086-key-modes.js |
| kmSync | 3505 | 24 | — | 0086-key-modes.js |
| kmLeave | 3530 | 1 | — | 0086-key-modes.js |
| focusExpr | 3531 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3545 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3565 | 9 | — | 0090-elements-2.js |
| givenRead | 3581 | 61 | — | 0090-elements-2.js |
| stopped | 3643 | 1 | — | 0090-elements-2.js |
| partOnly | 3645 | 14 | — | 0090-elements-2.js |
| leftOver | 3660 | 4 | — | 0090-elements-2.js |
| normalizeField | 3667 | 7 | — | 0090-elements-2.js |
| draftNow | 3679 | 1 | — | 0090-elements-2.js |
| syncTyping | 3720 | 1 | — | 0090-elements-2.js |
| widthsNow | 3725 | 1 | — | 0090-elements-2.js |
| exprChanged | 3728 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3752 | 1 | — | 0090-elements-2.js |
| asRead | 3753 | 1 | — | 0090-elements-2.js |
| treeProblem | 3776 | 30 | — | 0090-elements-2.js |
| isOpen | 3807 | 1 | — | 0090-elements-2.js |
| updateMathView | 3811 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3844 | 9 | — | 0090-elements-2.js |
| mathMarks | 3856 | 9 | — | 0090-elements-2.js |
| naturalSource | 3871 | 8 | — | 0090-elements-2.js |
| revealAt | 3879 | 10 | — | 0090-elements-2.js |
| revealIn | 3890 | 5 | — | 0090-elements-2.js |
| inputNotes | 3941 | 72 | — | 0090-elements-2.js |
| withNotes | 4015 | 10 | — | 0090-elements-2.js |
| previewFor | 4027 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4052 | 9 | — | 0090-elements-2.js |
| previewRefs | 4064 | 9 | — | 0090-elements-2.js |
| stopPreview | 4075 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4076 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4115 | 17 | — | 0090-elements-2.js |
| resultOf | 4134 | 1 | — | 0090-elements-2.js |
| shownText | 4135 | 6 | — | 0090-elements-2.js |
| displayResult | 4141 | 7 | — | 0090-elements-2.js |
| typedAgain | 4152 | 5 | — | 0090-elements-2.js |
| copyResultText | 4157 | 5 | — | 0090-elements-2.js |
| latexOf | 4165 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4199 | 20 | — | 0090-elements-2.js |
| ungroupText | 4221 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4227 | 4 | — | 0090-elements-2.js |
| resultText | 4231 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4242 | 40 | — | 0090-elements-2.js |
| supText | 4295 | 1 | — | 0090-elements-2.js |
| topApprox | 4297 | 13 | — | 0090-elements-2.js |
| answerWords | 4313 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4321 | 1 | — | 0090-elements-2.js |
| solved | 4322 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4325 | 1 | — | 0090-elements-2.js |
| resultLines | 4335 | 7 | — | 0090-elements-2.js |
| hasUnits | 4343 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4351 | 7 | — | 0090-elements-2.js |
| numberNodes | 4361 | 41 | — | 0090-elements-2.js |
| plainInto | 4403 | 14 | — | 0090-elements-2.js |
| groupText | 4423 | 14 | — | 0090-elements-2.js |
| mathWords | 4441 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4505 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4536 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4573 | 13 | — | 0090-elements-2.js |
| showResult | 4587 | 9 | — | 0090-elements-2.js |
| nearFit | 4596 | 12 | — | 0090-elements-2.js |
| showOnly | 4608 | 20 | — | 0090-elements-2.js |
| showReply | 4628 | 1 | — | 0090-elements-2.js |
| fitLines | 4631 | 37 | — | 0090-elements-2.js |
| isMathWord | 4671 | 1 | — | 0090-elements-2.js |
| mathResult | 4674 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4889 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4890 | 6 | — | 0090-elements-2.js |
| argName | 4976 | 8 | — | 0090-elements-2.js |
| argNames | 4984 | 1 | — | 0090-elements-2.js |
| kindText | 4985 | 7 | — | 0090-elements-2.js |
| lineMessage | 4995 | 1 | — | 0090-elements-2.js |
| localMessage | 4996 | 1 | — | 0090-elements-2.js |
| engineMessage | 4997 | 16 | — | 0090-elements-2.js |
| sayable | 5021 | 1 | — | 0090-elements-2.js |
| POLE | 5022 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5023 | 1 | — | 0090-elements-2.js |
| typedCall | 5025 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5029 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5040 | 1 | — | 0100-giac-1.js |
| casKind | 5044 | 4 | — | 0100-giac-1.js |
| lateReply | 5048 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5050 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5063 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5064 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5074 | 7 | — | 0100-giac-1.js |
| casHint | 5082 | 13 | — | 0100-giac-1.js |
| casLoad | 5098 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5102 | 9 | — | 0100-giac-1.js |
| casFailText | 5113 | 1 | — | 0100-giac-1.js |
| casPlain | 5120 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5121 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5126 | 6 | — | 0100-giac-1.js |
| casChecks | 5135 | 1 | — | 0100-giac-1.js |
| casSame | 5136 | 1 | — | 0100-giac-1.js |
| casClose | 5136 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5137 | 1 | — | 0100-giac-1.js |
| casCheck | 5137 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5144 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5174 | 21 | — | 0100-giac-1.js |
| casAngled | 5200 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5206 | 16 | — | 0100-giac-1.js |
| casSigned | 5225 | 9 | — | 0100-giac-1.js |
| casTry | 5235 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5383 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5406 | 65 | — | 0100-giac-1.js |
| whyNone | 5472 | 6 | — | 0100-giac-1.js |
| topArgs | 5479 | 10 | — | 0100-giac-1.js |
| orderNote | 5491 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5494 | 1 | — | 0100-giac-1.js |
| engineForm | 5495 | 1 | — | 0100-giac-1.js |
| exactAgain | 5506 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5517 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5555 | 15 | — | 0100-giac-1.js |
| quantityName | 5570 | 1 | — | 0100-giac-1.js |
| dimText | 5572 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5584 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5594 | 11 | — | 0100-giac-1.js |
| targetOf | 5606 | 19 | — | 0100-giac-1.js |
| dimSum | 5626 | 1 | — | 0100-giac-1.js |
| powersOf | 5627 | 1 | — | 0100-giac-1.js |
| sourceOf | 5629 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5648 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5649 | 1 | — | 0100-giac-1.js |
| otherKind | 5650 | 1 | — | 0100-giac-1.js |
| nearKind | 5653 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5711 | 25 | — | 0100-giac-1.js |
| showPreview | 5744 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5754 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5755 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5756 | 39 | — | 0100-giac-1.js |
| inchHint | 5798 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5812 | 1 | — | 0100-giac-1.js |
| symbolNote | 5815 | 21 | — | 0100-giac-1.js |
| inNote | 5837 | 4 | — | 0100-giac-1.js |
| inchNote | 5841 | 10 | — | 0100-giac-1.js |
| cutMessage | 5852 | 6 | — | 0100-giac-1.js |
| STARTING | 5859 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5874 | 1 | — | 0100-giac-1.js |
| fieldStep | 5875 | 1 | — | 0100-giac-1.js |
| later | 5876 | 1 | — | 0100-giac-1.js |
| waits | 5877 | 1 | — | 0100-giac-1.js |
| commit | 5898 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5917 | 5 | — | 0100-giac-1.js |
| unanswered | 5924 | 7 | — | 0100-giac-1.js |
| exactCame | 5934 | 3 | — | 0100-giac-1.js |
| commitWork | 5937 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6222 | 1 | — | 0100-giac-1.js |
| keptStale | 6223 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6227 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6231 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6242 | 11 | — | 0100-giac-1.js |
| keepLine | 6253 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6294 | 20 | — | 0100-giac-1.js |
| releaseKept | 6316 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6349 | 1 | — | 0100-giac-1.js |
| keptCut | 6356 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6407 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6432 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6465 | 16 | — | 0100-giac-1.js |
| definitionKept | 6483 | 23 | — | 0100-giac-1.js |
| definitionMade | 6506 | 11 | — | 0100-giac-1.js |
| setInput | 6517 | 13 | — | 0100-giac-1.js |
| hasAns | 6536 | 1 | — | 0110-giac-2.js |
| ansResolved | 6537 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6558 | 7 | — | 0110-giac-2.js |
| announce | 6590 | 7 | — | 0110-giac-2.js |
| formBoxes | 6623 | 1 | — | 0110-giac-2.js |
| cfRow | 6625 | 1 | — | 0110-giac-2.js |
| cfCol | 6626 | 1 | — | 0110-giac-2.js |
| cfOp | 6627 | 1 | — | 0110-giac-2.js |
| cfBig | 6628 | 1 | — | 0110-giac-2.js |
| cfT | 6629 | 1 | — | 0110-giac-2.js |
| cfLbl | 6630 | 1 | — | 0110-giac-2.js |
| textWidth | 6730 | 1 | — | 0110-giac-2.js |
| cfTeX | 6732 | 1 | — | 0110-giac-2.js |
| renderTeX | 6733 | 4 | — | 0110-giac-2.js |
| scanBox | 6741 | 11 | — | 0110-giac-2.js |
| boxText | 6753 | 5 | — | 0110-giac-2.js |
| asUnknown | 6761 | 5 | — | 0110-giac-2.js |
| formUnknown | 6769 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6771 | 9 | — | 0110-giac-2.js |
| formVar | 6781 | 5 | — | 0110-giac-2.js |
| formValue | 6786 | 10 | — | 0110-giac-2.js |
| eqNames | 6797 | 4 | — | 0110-giac-2.js |
| countEq | 6801 | 1 | — | 0110-giac-2.js |
| formProblems | 6803 | 36 | — | 0110-giac-2.js |
| formMissing | 6840 | 9 | — | 0110-giac-2.js |
| openForm | 6850 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6973 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7035 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7059 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7109 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7113 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7148 | 7 | — | 0110-giac-2.js |
| showCellPos | 7155 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7160 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7189 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7199 | 1 | — | 0110-giac-2.js |
| buildEquations | 7200 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7234 | 2 | — | 0110-giac-2.js |
| removeEquation | 7236 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7247 | 6 | — | 0110-giac-2.js |
| eqSide | 7254 | 5 | — | 0110-giac-2.js |
| solveExpr | 7259 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7273 | 4 | — | 0110-giac-2.js |
| closeForm | 7277 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7289 | 4 | — | 0110-giac-2.js |
| focusBox | 7296 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7305 | 11 | — | 0110-giac-2.js |
| formEnter | 7319 | 17 | — | 0110-giac-2.js |
| formChanged | 7336 | 68 | — | 0110-giac-2.js |
| revealResult | 7408 | 14 | — | 0110-giac-2.js |
| formInsert | 7423 | 16 | — | 0110-giac-2.js |
| formCalculate | 7439 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7472 | 8 | — | 0110-giac-2.js |
| formRestore | 7480 | 8 | — | 0110-giac-2.js |
| formRemember | 7489 | 19 | — | 0110-giac-2.js |
| keepDraft | 7511 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7516 | 5 | — | 0110-giac-2.js |
| formStep | 7522 | 14 | — | 0110-giac-2.js |
| formClear | 7536 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7547 | 23 | — | 0110-giac-2.js |
| matrixCells | 7571 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7581 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7594 | 8 | — | 0110-giac-2.js |
| tableIn | 7611 | 18 | — | 0110-giac-2.js |
| splitRow | 7629 | 1 | — | 0110-giac-2.js |
| pasteValue | 7645 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7653 | 10 | — | 0110-giac-2.js |
| pastedValues | 7664 | 7 | — | 0110-giac-2.js |
| pastedCells | 7672 | 8 | — | 0110-giac-2.js |
| pasteText | 7682 | 6 | — | 0110-giac-2.js |
| clipApi | 7691 | 1 | — | 0110-giac-2.js |
| clipShow | 7694 | 4 | — | 0110-giac-2.js |
| clipLook | 7698 | 8 | — | 0110-giac-2.js |
| clipPaste | 7706 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7719 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7788 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7797 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7826 | 27 | — | 0110-giac-2.js |
| parseBlock | 7854 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7868 | 21 | — | 0110-giac-2.js |
| formPaste | 7889 | 28 | — | 0110-giac-2.js |
| splitTop | 7919 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7930 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7973 | 9 | — | 0110-giac-2.js |
| hasX | 7988 | 1 | — | 0110-giac-2.js |
| r6 | 7989 | 1 | — | 0110-giac-2.js |
| eqVars | 7990 | 4 | — | 0110-giac-2.js |
| formGraphable | 7994 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8014 | 12 | — | 0110-giac-2.js |
| around | 8026 | 1 | — | 0110-giac-2.js |
| pairText | 8028 | 1 | — | 0110-giac-2.js |
| formGraph | 8029 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8113 | 11 | — | 0120-giac-3.js |
| plotSystem | 8125 | 15 | — | 0120-giac-3.js |
| matrixRows | 8151 | 15 | — | 0120-giac-3.js |
| graphRoute | 8166 | 39 | — | 0120-giac-3.js |
| graphOf | 8205 | 23 | — | 0120-giac-3.js |
| graphLabel | 8229 | 2 | — | 0120-giac-3.js |
| plottable | 8236 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8248 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8265 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8272 | 1 | — | 0120-giac-3.js |
| beforeClose | 8274 | 4 | — | 0120-giac-3.js |
| selectBox | 8280 | 17 | — | 0120-giac-3.js |
| firstPart | 8299 | 1 | — | 0120-giac-3.js |
| referenceParts | 8313 | 1 | — | 0120-giac-3.js |
| referenceText | 8314 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8315 | 1 | — | 0120-giac-3.js |
| lineRefs | 8317 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8318 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8345 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8367 | 1 | — | 0120-giac-3.js |
| asValue | 8370 | 1 | — | 0120-giac-3.js |
| refsPut | 8372 | 23 | — | 0120-giac-3.js |
| putAns | 8401 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8412 | 1 | — | 0120-giac-3.js |
| isOwnName | 8423 | 1 | — | 0120-giac-3.js |
| ansApart | 8424 | 1 | — | 0120-giac-3.js |
| ansFixed | 8425 | 12 | — | 0120-giac-3.js |
| ansNot | 8437 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8452 | 1 | — | 0120-giac-3.js |
| hasConstant | 8485 | 4 | — | 0120-giac-3.js |
| madeFunction | 8490 | 1 | — | 0120-giac-3.js |
| rowValue | 8492 | 10 | — | 0120-giac-3.js |
| wrapValue | 8507 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8510 | 7 | — | 0120-giac-3.js |
| roundHowText | 8518 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8524 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8530 | 1 | — | 0120-giac-3.js |
| sureZeros | 8535 | 6 | — | 0120-giac-3.js |
| endsOf | 8542 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8546 | 1 | — | 0120-giac-3.js |
| farFrom | 8548 | 8 | — | 0120-giac-3.js |
| halfUlp | 8557 | 1 | — | 0120-giac-3.js |
| keptValue | 8565 | 11 | — | 0120-giac-3.js |
| applyUnc | 8578 | 1 | — | 0120-giac-3.js |
| settlePM | 8583 | 1 | — | 0120-giac-3.js |
| settleUnc | 8588 | 24 | — | 0120-giac-3.js |
| pmRight | 8629 | 1 | — | 0120-giac-3.js |
| lossKind | 8630 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8645 | 1 | — | 0120-giac-3.js |
| lossFound | 8649 | 18 | — | 0120-giac-3.js |
| settleLoss | 8669 | 35 | — | 0120-giac-3.js |
| lossPreview | 8706 | 6 | — | 0120-giac-3.js |
| decParts | 8714 | 1 | — | 0120-giac-3.js |
| sigDigits | 8716 | 1 | — | 0120-giac-3.js |
| roundSig | 8718 | 1 | — | 0120-giac-3.js |
| decAgree | 8720 | 1 | — | 0120-giac-3.js |
| curPrecision | 8722 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8726 | 1 | — | 0120-giac-3.js |
| ansBack | 8742 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8759 | 1 | — | 0120-giac-3.js |
| bigGet | 8765 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8768 | 1 | — | 0120-giac-3.js |
| bigTried | 8769 | 1 | — | 0120-giac-3.js |
| hpGet | 8770 | 1 | — | 0120-giac-3.js |
| selUnc | 8774 | 5 | — | 0120-giac-3.js |
| lineUsable | 8780 | 1 | — | 0120-giac-3.js |
| refApprox | 8782 | 7 | — | 0120-giac-3.js |
| refineRefs | 8793 | 36 | — | 0120-giac-3.js |
| askExact | 8839 | 8 | — | 0120-giac-3.js |
| askValue | 8847 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8863 | 23 | — | 0120-giac-3.js |
| knowSure | 8888 | 26 | — | 0120-giac-3.js |
| sureRefs | 8915 | 6 | — | 0120-giac-3.js |
| lineAgain | 8926 | 1 | — | 0120-giac-3.js |
| ungrouped | 8927 | 1 | — | 0120-giac-3.js |
| bigExact | 8928 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8969 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8981 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8987 | 4 | — | 0120-giac-3.js |
| insertResult | 8992 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9030 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9039 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9041 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9047 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9048 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9056 | 1 | — | 0120-giac-3.js |
| renderHistory | 9064 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9103 | 6 | — | 0120-giac-3.js |
| drawOlder | 9109 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9126 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9130 | 12 | — | 0120-giac-3.js |
| seenExpr | 9143 | 1 | — | 0120-giac-3.js |
| historyItem | 9145 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9210 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9236 | 16 | — | 0120-giac-3.js |
| oneItems | 9259 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9260 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9261 | 11 | — | 0120-giac-3.js |
| oneLines | 9272 | 19 | — | 0120-giac-3.js |
| edgeFade | 9293 | 6 | — | 0120-giac-3.js |
| fadeSel | 9303 | 1 | — | 0120-giac-3.js |
| fadesIn | 9304 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9317 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9330 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9364 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9386 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9387 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9395 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9430 | 1 | — | 0120-giac-3.js |
| historyMenu | 9431 | 93 | — | 0120-giac-3.js |
| functionOfX | 9526 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9535 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9550 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9609 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9619 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9631 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9646 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9651 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9664 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9666 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9679 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9682 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9703 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9709 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9710 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9717 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9747 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9748 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9752 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9770 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9888 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9936 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10125 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10188 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10223 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10244 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11358 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11372 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11375 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11381 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11382 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11399 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11403 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11404 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11416 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11426 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11488 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11528 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11661 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11698 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11705 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11706 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11718 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11719 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11720 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11721 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11727 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11756 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11763 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11775 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11784 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11800 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11854 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11895 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11904 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11913 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11922 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11932 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11948 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11956 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11962 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11978 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11982 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11994 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11995 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11997 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12000 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12006 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12022 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12023 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12025 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12032 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12053 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12064 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12075 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12098 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12108 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12118 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12125 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12133 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12134 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12183 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12187 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12199 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12253 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12265 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12283 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12284 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12285 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12285 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12285 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12289 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12300 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12301 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12307 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12324 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12331 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12342 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12350 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12378 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12380 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12394 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12409 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12442 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12456 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12463 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12464 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12476 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12481 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12643 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12654 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12672 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12681 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12702 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12708 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12729 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12735 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12745 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12760 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12793 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12798 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12837 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12865 | 4 | — | 0150-a-line-of-the.js |
| layers | 12869 | 17 | — | 0150-a-line-of-the.js |
| panel | 12888 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12933 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13008 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13039 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13056 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13107 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13137 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13164 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13169 | 14 | — | 0160-examples.js |
| runStarter | 13183 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13193 | 1 | — | 0160-examples.js |
| useExample | 13335 | 4 | — | 0160-examples.js |
| openExamples | 13339 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13375 | 8 | — | 0170-catalogs.js |
| readCatalog | 13390 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13456 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13464 | 7 | — | 0170-catalogs.js |
| catName | 13512 | 1 | — | 0170-catalogs.js |
| openCatalog | 13682 | 67 | — | 0170-catalogs.js |
| localName | 13754 | 8 | — | 0170-catalogs.js |
| catalogRow | 13762 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13802 | 6 | — | 0170-catalogs.js |
| argSep | 13810 | 1 | — | 0170-catalogs.js |
| syntaxText | 13811 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13822 | 4 | — | 0170-catalogs.js |
| useItem | 13826 | 5 | — | 0170-catalogs.js |
| unitText | 13869 | 5 | — | 0170-catalogs.js |
| loadSugData | 13874 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13881 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13909 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13925 | 15 | — | 0170-catalogs.js |
| unitsIn | 13942 | 14 | — | 0170-catalogs.js |
| unitNote | 13956 | 1 | — | 0170-catalogs.js |
| conversionChips | 13996 | 13 | — | 0170-catalogs.js |
| nameChips | 14011 | 40 | — | 0170-catalogs.js |
| ownChips | 14052 | 7 | — | 0170-catalogs.js |
| unitCategory | 14060 | 4 | — | 0170-catalogs.js |
| showSuggest | 14064 | 11 | — | 0170-catalogs.js |
| applySuggest | 14076 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14102 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14144 | 62 | — | 0170-catalogs.js |
| argContext | 14212 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14230 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14267 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14301 | 1 | — | 0180-plot.js |
| topParts | 14303 | 12 | — | 0180-plot.js |
| topEquals | 14316 | 9 | — | 0180-plot.js |
| polarText | 14326 | 1 | — | 0180-plot.js |
| lineItems | 14328 | 28 | — | 0180-plot.js |
| equal2dKey | 14360 | 1 | — | 0180-plot.js |
| equal2dFor | 14361 | 9 | — | 0180-plot.js |
| plotItems | 14370 | 7 | — | 0180-plot.js |
| itemDefines | 14380 | 1 | — | 0180-plot.js |
| boxKind | 14395 | 1 | — | 0180-plot.js |
| tRange | 14397 | 1 | — | 0180-plot.js |
| sampleCurve | 14399 | 28 | — | 0180-plot.js |
| marchCells | 14429 | 48 | — | 0180-plot.js |
| gridAxis | 14477 | 1 | — | 0180-plot.js |
| computeImplicit | 14479 | 50 | — | 0180-plot.js |
| implicitWindow | 14530 | 8 | — | 0180-plot.js |
| shownExpr | 14541 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14553 | 1 | — | 0190-sliders.js |
| fkLetters | 14556 | 4 | — | 0190-sliders.js |
| sliderLetters | 14560 | 10 | — | 0190-sliders.js |
| withSliders | 14571 | 4 | — | 0190-sliders.js |
| sliderOf | 14578 | 9 | — | 0190-sliders.js |
| sliderSet | 14587 | 5 | — | 0190-sliders.js |
| sliderValues | 14592 | 5 | — | 0190-sliders.js |
| sliderShown | 14597 | 1 | — | 0190-sliders.js |
| sliderBox | 14600 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14728 | 22 | — | 0190-sliders.js |
| sliderGif | 14752 | 39 | — | 0190-sliders.js |
| frameWithBand | 14792 | 12 | — | 0190-sliders.js |
| closedCurve | 14806 | 6 | — | 0190-sliders.js |
| selfCrossings | 14818 | 35 | — | 0190-sliders.js |
| crossesItself | 14853 | 40 | — | 0190-sliders.js |
| polarCover | 14902 | 42 | — | 0190-sliders.js |
| overlapShare | 14944 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14984 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15015 | 1 | — | 0190-sliders.js |
| curveValue | 15016 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15037 | 23 | — | 0190-sliders.js |
| computeCurves | 15060 | 12 | — | 0190-sliders.js |
| curvesBox | 15073 | 8 | — | 0190-sliders.js |
| drawCurves | 15081 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15101 | 10 | — | 0190-sliders.js |
| openPlot | 15111 | 213 | — | 0190-sliders.js |
| openPlotWith | 15332 | 30 | — | 0190-sliders.js |
| askEngine | 15367 | 4 | — | 0190-sliders.js |
| askNumber | 15376 | 4 | — | 0190-sliders.js |
| askText | 15382 | 1 | — | 0190-sliders.js |
| withoutC | 15386 | 8 | — | 0190-sliders.js |
| applyPending | 15395 | 45 | — | 0190-sliders.js |
| compute | 15454 | 100 | — | 0190-sliders.js |
| autoView | 15554 | 50 | — | 0190-sliders.js |
| ctlRoom | 15605 | 4 | — | 0190-sliders.js |
| withoutRoom | 15610 | 5 | — | 0190-sliders.js |
| gifRoom | 15616 | 5 | — | 0190-sliders.js |
| niceStep | 15621 | 6 | — | 0190-sliders.js |
| fmt | 15628 | 7 | — | 0190-sliders.js |
| gridValues | 15637 | 8 | — | 0190-sliders.js |
| viewOk | 15646 | 4 | — | 0190-sliders.js |
| draw | 15650 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15761 | 27 | — | 0190-sliders.js |
| shortValue | 15790 | 10 | — | 0190-sliders.js |
| zoom | 15800 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15831 | 134 | — | 0190-sliders.js |
| showPoint | 15965 | 22 | — | 0190-sliders.js |
| setItems | 15988 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16020 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16068 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16069 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16074 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16093 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16097 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16098 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16113 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16142 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16156 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16181 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16244 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16250 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16252 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16256 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16268 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16282 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16288 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16297 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16323 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16341 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16365 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16377 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16386 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16389 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16399 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16419 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16442 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16452 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16466 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16494 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16500 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16524 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16544 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16567 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16573 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16581 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16603 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16634 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16640 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16650 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16682 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16702 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16704 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16714 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16732 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16740 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16749 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16779 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16791 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16804 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16806 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16811 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16817 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16818 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16820 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16821 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16828 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16838 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16846 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16898 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16919 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16924 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16932 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16947 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16979 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17048 | 65 | — | 0230-area.js |
| syncAreaBox | 17114 | 8 | — | 0230-area.js |
| setAreaOpen | 17124 | 11 | — | 0230-area.js |
| revToggled | 17137 | 11 | — | 0230-area.js |
| revFailed | 17156 | 6 | — | 0230-area.js |
| revLit | 17162 | 1 | — | 0230-area.js |
| revTo3d | 17163 | 25 | — | 0230-area.js |
| revHint | 17190 | 13 | — | 0230-area.js |
| revReady | 17205 | 7 | — | 0230-area.js |
| buildShapes | 17216 | 27 | — | 0230-area.js |
| buildShapes2d | 17243 | 1 | — | 0230-area.js |
| drawShape2d | 17246 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17258 | 23 | — | 0230-area.js |
| areaG | 17281 | 1 | — | 0230-area.js |
| areaTyped | 17285 | 1 | — | 0230-area.js |
| areaPairChanged | 17286 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17358 | 16 | — | 0230-area.js |
| findCrossings | 17378 | 52 | — | 0230-area.js |
| crossingsOver | 17433 | 12 | — | 0230-area.js |
| short | 17446 | 1 | — | 0230-area.js |
| splitRoots | 17448 | 8 | — | 0230-area.js |
| computeArea | 17459 | 12 | — | 0230-area.js |
| areaNotDrawn | 17472 | 10 | — | 0230-area.js |
| areaKey | 17483 | 4 | — | 0230-area.js |
| showAreaMode | 17487 | 7 | — | 0230-area.js |
| setAreaMode | 17494 | 11 | — | 0230-area.js |
| revealArea | 17506 | 9 | — | 0230-area.js |
| computeAreaOnly | 17516 | 95 | — | 0230-area.js |
| seriesY | 17613 | 11 | — | 0230-area.js |
| drawArea | 17624 | 88 | — | 0230-area.js |
| fmtK | 17713 | 5 | — | 0230-area.js |
| revState | 17719 | 4 | — | 0230-area.js |
| revUndoable | 17723 | 12 | — | 0230-area.js |
| revRestore | 17735 | 7 | — | 0230-area.js |
| revOpen | 17743 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17762 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17763 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17765 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17770 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17782 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17785 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17798 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17813 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17862 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17869 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17876 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17887 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17910 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17931 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17945 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17955 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17959 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18014 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18016 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18162 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18189 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18280 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18426 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18458 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18471 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18487 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18488 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18490 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18502 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18515 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18522 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18526 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18537 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18743 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18760 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18926 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18944 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18947 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18971 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18991 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18998 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19023 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19036 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19102 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19215 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19250 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19263 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19293 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19315 | 1 | — | 0260-volume.js |
| shapeTo3d | 19317 | 7 | — | 0260-volume.js |
| buildVolume3d | 19324 | 146 | — | 0260-volume.js |
| volumeAuto | 19472 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19484 | 7 | — | 0260-volume.js |
| drawSphere | 19493 | 26 | — | 0260-volume.js |
| clearVolume | 19520 | 8 | — | 0260-volume.js |
| setVolumeShade | 19530 | 15 | — | 0260-volume.js |
| solidNow | 19553 | 7 | — | 0260-volume.js |
| showSolidValues | 19560 | 17 | — | 0260-volume.js |
| solidRefresh | 19578 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19583 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19590 | 30 | — | 0260-volume.js |
| volumeSetup | 19621 | 10 | — | 0260-volume.js |
| realRegion | 19641 | 10 | — | 0260-volume.js |
| findRealRegion | 19651 | 58 | — | 0260-volume.js |
| signChanges | 19710 | 9 | — | 0260-volume.js |
| polar | 19719 | 1 | — | 0260-volume.js |
| regionExpr | 19722 | 6 | — | 0260-volume.js |
| regionNumeric | 19730 | 10 | — | 0260-volume.js |
| regionDigits | 19741 | 1 | — | 0260-volume.js |
| regionExact | 19747 | 1 | — | 0260-volume.js |
| regionIntegral | 19750 | 8 | — | 0260-volume.js |
| aboutValue | 19759 | 1 | — | 0260-volume.js |
| computeVolume | 19762 | 32 | — | 0260-volume.js |
| encOffer | 19797 | 9 | — | 0260-volume.js |
| computeSurface | 19808 | 71 | — | 0260-volume.js |
| encD | 19902 | 1 | — | 0260-volume.js |
| encGrid | 19904 | 5 | — | 0260-volume.js |
| encParts | 19910 | 22 | — | 0260-volume.js |
| encEdge | 19934 | 14 | — | 0260-volume.js |
| nearSimples | 19949 | 12 | — | 0260-volume.js |
| nearSimple | 19961 | 1 | — | 0260-volume.js |
| shiftSq | 19963 | 1 | — | 0260-volume.js |
| encValues | 19965 | 1 | — | 0260-volume.js |
| encRound | 19967 | 39 | — | 0260-volume.js |
| encRect | 20008 | 33 | — | 0260-volume.js |
| encSum | 20043 | 28 | — | 0260-volume.js |
| encNumeric | 20073 | 6 | — | 0260-volume.js |
| encText | 20080 | 12 | — | 0260-volume.js |
| encExpr | 20094 | 13 | — | 0260-volume.js |
| encIntegral | 20109 | 20 | — | 0260-volume.js |
| encRegion | 20132 | 34 | — | 0260-volume.js |
| computeEnclosed | 20167 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20257 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20258 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20271 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20283 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20304 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20306 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20406 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20479 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20496 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20496 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20498 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20506 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20521 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20529 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20535 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20570 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20580 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20592 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20676 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20682 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20691 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20770 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20772 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20781 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20806 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20837 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20903 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20923 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20936 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20947 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20948 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20954 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21012 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21013 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21013 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21014 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21015 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21017 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21054 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21068 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21069 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21075 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21099 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21108 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21143 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21150 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21153 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21160 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21178 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21185 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21213 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21219 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21220 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21410 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21423 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21473 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21481 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21497 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21531 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21549 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21550 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21557 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21563 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21575 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21580 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21595 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21614 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21635 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21685 | 10 | — | 0290-3d-plot-1.js |
| labText | 21696 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21699 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21700 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21711 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21726 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21731 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21750 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21765 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21794 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21796 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21798 | 1 | — | 0290-3d-plot-1.js |
| digits | 21800 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21810 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21814 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21821 | 29 | — | 0290-3d-plot-1.js |
| digText | 21851 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21860 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21862 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21864 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21868 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21880 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21960 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21969 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21985 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21992 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22167 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22194 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22223 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22244 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22256 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22269 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22282 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22340 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22343 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22372 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22450 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22481 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22522 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22567 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22574 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22580 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22589 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22594 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22600 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22601 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22602 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22606 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22607 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22608 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22616 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22668 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22692 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22749 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22779 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22812 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22836 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22843 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22902 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22909 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23120 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23139 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23182 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23185 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23186 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23188 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23192 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23198 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23313 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23362 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23382 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23517 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23530 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23587 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23708 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23873 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23916 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24117 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24138 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24140 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24151 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24170 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24201 | 1 | — | 0310-3d-plot-3.js |
| pp | 24203 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24206 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24213 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24223 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24230 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24268 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24308 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24316 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24323 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24353 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24355 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24362 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24379 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24393 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24468 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24583 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24653 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24682 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24735 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24760 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24819 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24831 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25083 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25087 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25874 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25887 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25908 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25939 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26159 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26160 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26162 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26171 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26172 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26176 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26184 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26185 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26191 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26202 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26203 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26216 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26249 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26263 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26283 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26306 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26330 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26350 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26367 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26372 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26378 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26392 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26393 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26418 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26444 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26458 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26482 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26495 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26522 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27066 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27072 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27076 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27077 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27078 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27084 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27103 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27161 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27165 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27171 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27179 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27192 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27397 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27454 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27457 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27460 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27461 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27462 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27488 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27495 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27507 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27516 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27536 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27559 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27565 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27569 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27588 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27626 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27670 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27704 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27706 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27707 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27713 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27715 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27727 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27740 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27752 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27763 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27782 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27795 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27817 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27824 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27836 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27841 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27886 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27914 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27929 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27977 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28225 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28250 | 14 | — | 0380-user-definitions.js |
| noteNames | 28265 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28284 | 8 | — | 0380-user-definitions.js |
| noArgument | 28293 | 1 | — | 0380-user-definitions.js |
| savedForm | 28295 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28300 | 30 | — | 0380-user-definitions.js |
| renameDef | 28334 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28345 | 5 | — | 0380-user-definitions.js |
| defsNow | 28395 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28401 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28417 | 1 | — | 0380-user-definitions.js |
| openDefs | 28418 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28573 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28581 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28600 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28635 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28646 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28647 | 5 | — | 0400-history-search-selection.js |
| againFor | 28655 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28662 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28669 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28679 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28683 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28731 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28743 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28764 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28776 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28789 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28802 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28803 | 32 | — | 0400-history-search-selection.js |
| selKey | 28840 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28841 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28865 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28890 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28898 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28927 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28934 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28948 | 15 | — | 0400-history-search-selection.js |
| putSum | 28964 | 35 | — | 0400-history-search-selection.js |
| selMore | 28999 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29037 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29042 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29054 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29055 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29071 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29080 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29118 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29132 | 7 | — | 0410-memory-keys.js |
| showMemory | 29139 | 12 | — | 0410-memory-keys.js |
| memOp | 29157 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29177 | 1 | — | 0410-memory-keys.js |
| memRecall | 29186 | 3 | — | 0410-memory-keys.js |
| memAdd | 29191 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29265 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29270 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29285 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29303 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29318 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29335 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29340 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29357 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29367 | 5 | — | 0420-what-is-new.js |
| CARDS | 29374 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29385 | 5 | — | 0420-what-is-new.js |
| closeNews | 29392 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29393 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29437 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29460 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29461 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29464 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29475 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29477 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29505 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29511 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29519 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29524 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29533 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29583 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29585 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29601 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29611 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29621 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29629 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29631 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29652 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29674 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29692 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29701 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29718 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29721 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29727 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29736 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29746 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29757 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29782 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29786 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29793 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29814 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29815 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29829 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29835 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29841 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29856 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29960 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29967 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29995 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30001 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30010 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30017 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30024 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30030 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30035 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30040 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30041 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30042 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30051 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30056 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30067 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30074 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30098 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30101 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30115 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30116 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30125 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30156 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30166 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30171 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30174 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30177 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30181 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30192 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30211 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30465 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30482 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30484 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30492 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30496 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30503 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30512 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30519 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30526 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30549 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30550 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30554 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30566 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30580 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30642 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30675 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30762 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30779 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30784 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30790 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30828 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30830 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30832 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30835 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30842 | 1 | — | 0440-everyday-calculations.js |
| grown | 30845 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30850 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 30964 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30966 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31006 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31015 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31022 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31025 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31029 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31029 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31031 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31032 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31033 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31035 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31037 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31050 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31054 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31055 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31059 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31119 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31127 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31134 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31149 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31213 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31312 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31386 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31437 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31514 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31558 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31568 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31630 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31637 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31639 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31659 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31660 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31661 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31663 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31666 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31667 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31713 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31728 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31732 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31738 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31744 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31791 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31807 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31809 | 5 | — | 0460-statistics-1.js |
| statNum | 31815 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31830 | 5 | — | 0460-statistics-1.js |
| statVal | 31839 | 4 | — | 0460-statistics-1.js |
| statPlain | 31851 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31862 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31874 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31886 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31899 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31906 | 4 | — | 0460-statistics-1.js |
| statMedian | 31916 | 1 | — | 0460-statistics-1.js |
| statSum | 31920 | 5 | — | 0460-statistics-1.js |
| statDevs | 31927 | 4 | — | 0460-statistics-1.js |
| statOne | 31932 | 17 | — | 0460-statistics-1.js |
| allSame | 31952 | 1 | — | 0460-statistics-1.js |
| statLine | 31955 | 17 | — | 0460-statistics-1.js |
| statR2 | 31975 | 9 | — | 0460-statistics-1.js |
| statModels | 31985 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32110 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32124 | 1 | — | 0460-statistics-1.js |
| notePut | 32125 | 1 | — | 0460-statistics-1.js |
| noteSum | 32126 | 1 | — | 0460-statistics-1.js |
| cellPut | 32129 | 1 | — | 0460-statistics-1.js |
| cellSum | 32130 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32131 | 21 | — | 0460-statistics-1.js |
| slipKey | 32180 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32182 | 155 | — | 0460-statistics-1.js |
| importDecode | 32354 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32372 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32393 | 7 | — | 0460-statistics-1.js |
| importParse | 32401 | 33 | — | 0460-statistics-1.js |
| importFailText | 32434 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32448 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32463 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32539 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32563 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32569 | 2 | — | 0460-statistics-1.js |
| noteWord | 32573 | 1 | — | 0460-statistics-1.js |
| noteUses | 32575 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32589 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33302 | 9 | — | 0470-statistics-2.js |
| DISTS | 33312 | 7 | — | 0470-statistics-2.js |
| distCheck | 33321 | 7 | — | 0470-statistics-2.js |
| distPdf | 33329 | 14 | — | 0470-statistics-2.js |
| distMoments | 33364 | 7 | — | 0470-statistics-2.js |
| distRange | 33371 | 8 | — | 0470-statistics-2.js |
| distExpr | 33385 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33400 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33420 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33463 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33491 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33507 | 8 | — | 0470-statistics-2.js |
| tickNum | 33515 | 1 | — | 0470-statistics-2.js |
| binStep | 33519 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33530 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33532 | 1 | — | 0470-statistics-2.js |
| statsNow | 33538 | 1 | — | 0470-statistics-2.js |
| statsWith | 33545 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33557 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33580 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33594 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34350 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34356 | 5 | — | 0470-statistics-2.js |
| unitKind | 34374 | 1 | — | 0470-statistics-2.js |
| convUnits | 34377 | 1 | — | 0470-statistics-2.js |
| unitShort | 34379 | 1 | — | 0470-statistics-2.js |
| unitName | 34381 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34383 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34384 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34386 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34388 | 4 | — | 0470-statistics-2.js |
| plainText | 34398 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34400 | 6 | — | 0470-statistics-2.js |
| currencySign | 34407 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34414 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34420 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34422 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34425 | 1 | — | 0470-statistics-2.js |
| unitParts | 34427 | 13 | — | 0470-statistics-2.js |
| unitWords | 34441 | 1 | — | 0470-statistics-2.js |
| unitFind | 34443 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34465 | 33 | — | 0470-statistics-2.js |
| openConverter | 34500 | 5 | — | 0470-statistics-2.js |
| convertPane | 34512 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34519 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34983 | 7 | — | 0480-tools-1.js |
| toolTexts | 34995 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35008 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35017 | 4 | — | 0480-tools-1.js |
| toolMoment | 35026 | 1 | — | 0480-tools-1.js |
| toolCopy | 35027 | 1 | — | 0480-tools-1.js |
| toolKeep | 35028 | 1 | — | 0480-tools-1.js |
| toolMemo | 35030 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35031 | 1 | — | 0480-tools-1.js |
| itApi | 35032 | 8 | — | 0480-tools-1.js |
| loadCAD | 35041 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35047 | 4 | — | 0480-tools-1.js |
| cadApi | 35051 | 12 | — | 0480-tools-1.js |
| openCAD | 35063 | 4 | — | 0480-tools-1.js |
| pickCad | 35069 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35094 | 8 | — | 0480-tools-1.js |
| cadArrived | 35102 | 26 | — | 0480-tools-1.js |
| loadAR | 35129 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35132 | 4 | — | 0480-tools-1.js |
| arApi | 35138 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35145 | 3 | — | 0480-tools-1.js |
| loadTech | 35151 | 4 | — | 0480-tools-1.js |
| jsonOf | 35155 | 1 | — | 0480-tools-1.js |
| techApi | 35156 | 23 | — | 0480-tools-1.js |
| openTech | 35179 | 3 | — | 0480-tools-1.js |
| openToolLine | 35183 | 1 | — | 0480-tools-1.js |
| itKindOf | 35188 | 17 | — | 0480-tools-1.js |
| itWork | 35205 | 4 | — | 0480-tools-1.js |
| itPreview | 35210 | 8 | — | 0480-tools-1.js |
| itCommit | 35219 | 13 | — | 0480-tools-1.js |
| updateItBand | 35235 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35251 | 3 | — | 0480-tools-1.js |
| useTool | 35254 | 12 | — | 0480-tools-1.js |
| toolRow | 35266 | 5 | — | 0480-tools-1.js |
| openTools | 35272 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35342 | 2 | — | 0480-tools-1.js |
| PV | 35345 | 23 | — | 0480-tools-1.js |
| PHYS | 35370 | 146 | — | 0480-tools-1.js |
| typedSig | 35518 | 8 | — | 0480-tools-1.js |
| sigRound | 35530 | 17 | — | 0480-tools-1.js |
| unitShow | 35548 | 1 | — | 0480-tools-1.js |
| supNum | 35549 | 1 | — | 0480-tools-1.js |
| unitDim | 35552 | 8 | — | 0480-tools-1.js |
| closedExpr | 35563 | 1 | — | 0480-tools-1.js |
| physValue | 35564 | 16 | — | 0480-tools-1.js |
| physParse | 35581 | 6 | — | 0480-tools-1.js |
| physAsk | 35600 | 1 | — | 0480-tools-1.js |
| physGate | 35602 | 25 | — | 0480-tools-1.js |
| physSolve | 35627 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35679 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35876 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35877 | 1 | — | 0480-tools-1.js |
| prRng | 35880 | 5 | — | 0480-tools-1.js |
| prGcd | 35885 | 1 | — | 0480-tools-1.js |
| prQ | 35886 | 1 | — | 0480-tools-1.js |
| prQtext | 35887 | 1 | — | 0480-tools-1.js |
| prPoly | 35890 | 9 | — | 0480-tools-1.js |
| prMake | 35900 | 75 | — | 0480-tools-1.js |
| prSteps | 35976 | 1 | — | 0480-tools-1.js |
| prAsk | 35977 | 6 | — | 0480-tools-1.js |
| prAnswer | 35984 | 8 | — | 0480-tools-1.js |
| prParts | 35993 | 7 | — | 0480-tools-1.js |
| prJudge | 36001 | 23 | — | 0480-tools-1.js |
| prHint | 36025 | 11 | — | 0480-tools-1.js |
| prRedo | 36036 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36037 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36038 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36042 | 2 | — | 0480-tools-1.js |
| prIsIT | 36044 | 1 | — | 0480-tools-1.js |
| prSub | 36045 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36046 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36047 | 76 | — | 0480-tools-1.js |
| prAskIT | 36123 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36149 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36161 | 18 | — | 0480-tools-1.js |
| prHintIT | 36180 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36208 | 32 | — | 0480-tools-1.js |
| itGoName | 36356 | 6 | — | 0490-tools-2.js |
| itGo | 36362 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36367 | 23 | — | 0490-tools-2.js |
| openITIndex | 36390 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36404 | 13 | — | 0490-tools-2.js |
| prPrint | 36417 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36427 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36537 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36621 | 1 | — | 0490-tools-2.js |
| cardOf | 36630 | 1 | — | 0490-tools-2.js |
| levelName | 36631 | 1 | — | 0490-tools-2.js |
| openLearn | 36632 | 31 | — | 0490-tools-2.js |
| cardGraph | 36664 | 37 | — | 0490-tools-2.js |
| cardExample | 36705 | 18 | — | 0490-tools-2.js |
| cardSection | 36723 | 1 | — | 0490-tools-2.js |
| symLearned | 36740 | 1 | — | 0490-tools-2.js |
| symDictInto | 36741 | 25 | — | 0490-tools-2.js |
| symExample | 36770 | 7 | — | 0490-tools-2.js |
| symSlider | 36778 | 28 | — | 0490-tools-2.js |
| openSymCard | 36807 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36834 | 33 | — | 0490-tools-2.js |
| openCard | 36868 | 35 | — | 0490-tools-2.js |
| autoArgs | 36904 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36905 | 27 | — | 0490-tools-2.js |
| keyWhere | 36936 | 8 | — | 0490-tools-2.js |
| howShown | 36944 | 1 | — | 0490-tools-2.js |
| howGo | 36945 | 1 | — | 0490-tools-2.js |
| howRow | 36946 | 9 | — | 0490-tools-2.js |
| cardForLine | 36956 | 24 | — | 0490-tools-2.js |
| cardKeys | 36981 | 1 | — | 0490-tools-2.js |
| cardHow | 36986 | 7 | — | 0490-tools-2.js |
| lsE | 36994 | 1 | — | 0490-tools-2.js |
| lsS | 36995 | 1 | — | 0490-tools-2.js |
| ownText | 36997 | 1 | — | 0490-tools-2.js |
| lessonFill | 37008 | 10 | — | 0490-tools-2.js |
| prHow | 37020 | 1 | — | 0490-tools-2.js |
| unitSheet | 37023 | 10 | — | 0490-tools-2.js |
| newestLine | 37036 | 1 | — | 0490-tools-2.js |
| openToolId | 37037 | 1 | — | 0490-tools-2.js |
| open3dTry | 37039 | 7 | — | 0490-tools-2.js |
| needLine | 37046 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37047 | 36 | — | 0490-tools-2.js |
| openAppCard | 37083 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37102 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37107 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37115 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37125 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37159 | 8 | — | 0500-lists.js |
| openLists | 37167 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37191 | 2 | — | 0510-result-actions.js |
| copyActs | 37193 | 1 | — | 0510-result-actions.js |
| valueSheet | 37194 | 6 | — | 0510-result-actions.js |
| resultSheet | 37208 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37221 | 7 | — | 0510-result-actions.js |
| keepResult | 37236 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37246 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37427 | 24 | — | 0520-settings.js |
| openSettings | 37451 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37660 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37702 | 1 | — | 0520-settings.js |
| updateChips | 37703 | 12 | — | 0520-settings.js |
| fitBar | 37723 | 6 | — | 0520-settings.js |
| fitEntry | 37748 | 33 | — | 0520-settings.js |
| fieldInSight | 37783 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37793 | 10 | — | 0520-settings.js |
| precisionOther | 37804 | 6 | — | 0520-settings.js |
| cycle | 37810 | 7 | — | 0520-settings.js |
| quickNow | 37821 | 1 | — | 0520-settings.js |
| quickSheet | 37822 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37844 | 6 | — | 0520-settings.js |
| saveSettings | 37855 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37873 | 5 | — | 0530-about.js |
| shareApp | 37879 | 6 | — | 0530-about.js |
| sendFeedback | 37887 | 9 | — | 0530-about.js |
| openAbout | 37896 | 53 | — | 0530-about.js |
| loadLicenses | 37950 | 10 | — | 0530-about.js |
| openLicenses | 37960 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37989 | 1 | — | 0540-pro.js |
| proPrompt | 37995 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38032 | 5 | — | 0540-pro.js |
| openTerms | 38040 | 1 | — | 0540-pro.js |
| cautionLine | 38046 | 4 | — | 0540-pro.js |
| joinSentences | 38051 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38056 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38068 | 1 | — | 0540-pro.js |
| PRO_LINE | 38070 | 24 | — | 0540-pro.js |
| PRO_INFO | 38095 | 32 | — | 0540-pro.js |
| proFeatures | 38131 | 7 | — | 0540-pro.js |
| proIco | 38161 | 6 | — | 0540-pro.js |
| freeFeatures | 38168 | 6 | — | 0540-pro.js |
| openPro | 38174 | 7 | — | 0540-pro.js |
| proStrip | 38185 | 18 | — | 0540-pro.js |
| fillPro | 38203 | 78 | — | 0540-pro.js |
| buyPro | 38281 | 4 | — | 0540-pro.js |
| restorePro | 38285 | 5 | — | 0540-pro.js |
| proChanged | 38291 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38307 | 30 | — | 0550-export.js |
| plainNumber | 38342 | 4 | — | 0550-export.js |
| clearHistImport | 38354 | 4 | histImport | 0550-export.js |
| importHistory | 38358 | 6 | histImport | 0550-export.js |
| csvContext | 38379 | 6 | — | 0550-export.js |
| readContext | 38385 | 13 | — | 0550-export.js |
| mapSnapshot | 38398 | 1 | — | 0550-export.js |
| fitFormOk | 38403 | 1 | — | 0550-export.js |
| histArith | 38404 | 1 | — | 0550-export.js |
| histValueOk | 38405 | 1 | — | 0550-export.js |
| saysExact | 38408 | 1 | — | 0550-export.js |
| keptValueOk | 38409 | 1 | — | 0550-export.js |
| histDec | 38417 | 1 | — | 0550-export.js |
| histValueCell | 38436 | 1 | — | 0550-export.js |
| histSolFits | 38439 | 9 | — | 0550-export.js |
| histValueFits | 38451 | 21 | — | 0550-export.js |
| histToolFromFile | 38476 | 15 | — | 0550-export.js |
| exprForm | 38495 | 1 | — | 0550-export.js |
| histKeyExpr | 38496 | 1 | — | 0550-export.js |
| histFromComma | 38498 | 7 | — | 0550-export.js |
| histFromFile | 38509 | 6 | — | 0550-export.js |
| histExprFromFile | 38518 | 4 | — | 0550-export.js |
| histMinute | 38524 | 1 | — | 0550-export.js |
| histFileSame | 38537 | 23 | — | 0550-export.js |
| histAnswerKey | 38563 | 6 | — | 0550-export.js |
| histSameLine | 38572 | 2 | — | 0550-export.js |
| renumberRead | 38578 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38593 | 6 | — | 0550-export.js |
| parseHistoryFile | 38600 | 102 | — | 0550-export.js |
| histCsvKey | 38728 | 1 | — | 0550-export.js |
| readHistoryFile | 38737 | 85 | histPinned | 0550-export.js |
| historyFileText | 38826 | 1 | — | 0550-export.js |
| exportHistory | 38829 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38853 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38858 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38866 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38876 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38882 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38891 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38909 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38939 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38962 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38974 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38985 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39026 | 7 | — | 0570-back-pause.js |
| resetKeys | 39037 | 5 | — | 0570-back-pause.js |
| resetSheet | 39042 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39067 | 12 | — | 0570-back-pause.js |
| undoReady | 39081 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39085 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39087 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39090 | 7 | — | 0570-back-pause.js |
| resetAll | 39097 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39127 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39136 | 23 | — | 0570-back-pause.js |
| defsOf | 39159 | 1 | — | 0570-back-pause.js |
| namesGone | 39161 | 10 | — | 0570-back-pause.js |
| putBackLater | 39174 | 7 | — | 0570-back-pause.js |
| lostSheet | 39183 | 10 | — | 0570-back-pause.js |
| resetUndo | 39193 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39254 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39263 | 4 | — | 0570-back-pause.js |
| plainObj | 39267 | 1 | — | 0570-back-pause.js |
| keptInner | 39269 | 1 | — | 0570-back-pause.js |
| nameOk | 39271 | 1 | — | 0570-back-pause.js |
| textOk | 39272 | 1 | — | 0570-back-pause.js |
| defVarOk | 39273 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39274 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39277 | 2 | — | 0570-back-pause.js |
| backupValue | 39280 | 57 | — | 0570-back-pause.js |
| backupCheck | 39340 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39389 | 4 | — | 0570-back-pause.js |
| utf8Size | 39414 | 10 | — | 0570-back-pause.js |
| megabytes | 39424 | 1 | — | 0570-back-pause.js |
| groupedInt | 39425 | 1 | — | 0570-back-pause.js |
| backupOver | 39427 | 35 | — | 0570-back-pause.js |
| backupData | 39463 | 24 | — | 0570-back-pause.js |
| backupExport | 39487 | 31 | — | 0570-back-pause.js |
| backupSaved | 39519 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39533 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39551 | 13 | — | 0570-back-pause.js |
| backupArrived | 39565 | 7 | — | 0570-back-pause.js |
| backupSheet | 39573 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39603 | 1 | — | 0570-back-pause.js |
| defineEach | 39605 | 13 | — | 0570-back-pause.js |
| backupApply | 39618 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39669 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39670 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39703 | 3 | — | 0580-boot.js |
| activeSkin | 39706 | 1 | — | 0580-boot.js |
| skinFace | 39708 | 6 | — | 0580-boot.js |
| openSettingAt | 39715 | 8 | — | 0580-boot.js |
| openThemes | 39724 | 5 | — | 0580-boot.js |
| closeSkinTip | 39734 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39735 | 21 | skinTip | 0580-boot.js |
| tellBars | 39759 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39769 | 7 | — | 0580-boot.js |
| addKeyHint | 39777 | 4 | — | 0580-boot.js |
| syncKeyHints | 39781 | 6 | — | 0580-boot.js |
| fitKeyHints | 39789 | 13 | — | 0580-boot.js |
| applyTheme | 39803 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39834 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39859 | 18 | — | 0580-boot.js |
| chooseLanguage | 39880 | 5 | — | 0580-boot.js |
| langAutoLabel | 39886 | 5 | — | 0580-boot.js |
| langAutoNote | 39891 | 1 | — | 0580-boot.js |
| setLanguage | 39892 | 27 | — | 0580-boot.js |
| laterScript | 39948 | 23 | — | 0580-boot.js |
| holdTaps | 39973 | 18 | — | 0580-boot.js |
| readKatex | 39992 | 19 | — | 0580-boot.js |
| wordsMoved | 40015 | 7 | — | 0580-boot.js |
| afterStart | 40022 | 1 | — | 0580-boot.js |
| boot | 40023 | 38 | — | 0580-boot.js |
| startEngine | 40063 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40065 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40112 | 7 | — | 0580-boot.js |
