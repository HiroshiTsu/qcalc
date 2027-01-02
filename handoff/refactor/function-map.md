# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,194、ページの関数の一番上の関数 1,845、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25102 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33643 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32638 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26539 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5940 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34568 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30260 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24846 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27994 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15117 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37500 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18552 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27209 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23931 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9939 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21235 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35728 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22924 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22007 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18775 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12487 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23723 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32231 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28435 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19339 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35419 | 146 | tools | 0480-tools-1.js |
| revShells | 18031 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18295 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5238 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15846 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12657 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1908 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1729 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11683 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1915 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2425 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28616 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9066 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28759 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32510 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1912 | 63 | 2 | keepLine, releaseKept |
| histSel | 1889 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1917 | 8 | 2 | liveCell, liveCellOff |
| page | 2193 | 8 | 2 | setPage, settingsChanged |
| sugData | 13848 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1891 | 5 | 2 | memAdd, memOp |
| backupTip | 39717 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1889 | 4 | 2 | closeNews, showNews |
| fromBand | 1918 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5862 | 4 | 2 | commit, commitWork |
| stopping | 5862 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39782 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1917 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3680 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5862 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13169 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13848 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38400 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39022 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3680 | 13 | 1 | tryEngine |
| ansNos | 1747 | 10 | 1 | setAnsNos |
| PRO | 1287 | 6 | 1 | proChanged |
| dualKeys | 2425 | 6 | 1 | applyDualKeys |
| rpnKeys | 2380 | 5 | 1 | buildKeypad |
| digitsSeen | 29669 | 4 | 1 | digitsMark |
| histQuery | 1889 | 3 | 1 | closeHistSearch |
| liveRes | 1916 | 3 | 1 | showPreview |
| histReveal | 1921 | 3 | 1 | revealHistLine |
| histTouching | 1931 | 3 | 1 | histTouchEnd |
| pinch | 2042 | 3 | 1 | bindPinch |
| engineName | 37912 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2539 | 2 | 1 | progBand |
| rpnEl | 2739 | 2 | 1 | rpnPaint |
| previewTimer | 3680 | 2 | 1 | exprChanged |
| busyTimer | 5862 | 2 | 1 | commitWork |
| flashTimer | 6233 | 2 | 1 | flashRecorded |
| iRad | 16261 | 2 | 1 | computeCurveSolid |
| engineError | 37912 | 2 | 1 | tryEngine |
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
| readingNote | 12470 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12482 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12487 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12649 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12660 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12678 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12687 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12708 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12714 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12735 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12741 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12751 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12766 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12799 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12804 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12843 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12871 | 4 | — | 0150-a-line-of-the.js |
| layers | 12875 | 17 | — | 0150-a-line-of-the.js |
| panel | 12894 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12939 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13014 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13045 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13062 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13113 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13143 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13170 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13175 | 14 | — | 0160-examples.js |
| runStarter | 13189 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13199 | 1 | — | 0160-examples.js |
| useExample | 13341 | 4 | — | 0160-examples.js |
| openExamples | 13345 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13381 | 8 | — | 0170-catalogs.js |
| readCatalog | 13396 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13462 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13470 | 7 | — | 0170-catalogs.js |
| catName | 13518 | 1 | — | 0170-catalogs.js |
| openCatalog | 13688 | 67 | — | 0170-catalogs.js |
| localName | 13760 | 8 | — | 0170-catalogs.js |
| catalogRow | 13768 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13808 | 6 | — | 0170-catalogs.js |
| argSep | 13816 | 1 | — | 0170-catalogs.js |
| syntaxText | 13817 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13828 | 4 | — | 0170-catalogs.js |
| useItem | 13832 | 5 | — | 0170-catalogs.js |
| unitText | 13875 | 5 | — | 0170-catalogs.js |
| loadSugData | 13880 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13887 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13915 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13931 | 15 | — | 0170-catalogs.js |
| unitsIn | 13948 | 14 | — | 0170-catalogs.js |
| unitNote | 13962 | 1 | — | 0170-catalogs.js |
| conversionChips | 14002 | 13 | — | 0170-catalogs.js |
| nameChips | 14017 | 40 | — | 0170-catalogs.js |
| ownChips | 14058 | 7 | — | 0170-catalogs.js |
| unitCategory | 14066 | 4 | — | 0170-catalogs.js |
| showSuggest | 14070 | 11 | — | 0170-catalogs.js |
| applySuggest | 14082 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14108 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14150 | 62 | — | 0170-catalogs.js |
| argContext | 14218 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14236 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14273 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14307 | 1 | — | 0180-plot.js |
| topParts | 14309 | 12 | — | 0180-plot.js |
| topEquals | 14322 | 9 | — | 0180-plot.js |
| polarText | 14332 | 1 | — | 0180-plot.js |
| lineItems | 14334 | 28 | — | 0180-plot.js |
| equal2dKey | 14366 | 1 | — | 0180-plot.js |
| equal2dFor | 14367 | 9 | — | 0180-plot.js |
| plotItems | 14376 | 7 | — | 0180-plot.js |
| itemDefines | 14386 | 1 | — | 0180-plot.js |
| boxKind | 14401 | 1 | — | 0180-plot.js |
| tRange | 14403 | 1 | — | 0180-plot.js |
| sampleCurve | 14405 | 28 | — | 0180-plot.js |
| marchCells | 14435 | 48 | — | 0180-plot.js |
| gridAxis | 14483 | 1 | — | 0180-plot.js |
| computeImplicit | 14485 | 50 | — | 0180-plot.js |
| implicitWindow | 14536 | 8 | — | 0180-plot.js |
| shownExpr | 14547 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14559 | 1 | — | 0190-sliders.js |
| fkLetters | 14562 | 4 | — | 0190-sliders.js |
| sliderLetters | 14566 | 10 | — | 0190-sliders.js |
| withSliders | 14577 | 4 | — | 0190-sliders.js |
| sliderOf | 14584 | 9 | — | 0190-sliders.js |
| sliderSet | 14593 | 5 | — | 0190-sliders.js |
| sliderValues | 14598 | 5 | — | 0190-sliders.js |
| sliderShown | 14603 | 1 | — | 0190-sliders.js |
| sliderBox | 14606 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14734 | 22 | — | 0190-sliders.js |
| sliderGif | 14758 | 39 | — | 0190-sliders.js |
| frameWithBand | 14798 | 12 | — | 0190-sliders.js |
| closedCurve | 14812 | 6 | — | 0190-sliders.js |
| selfCrossings | 14824 | 35 | — | 0190-sliders.js |
| crossesItself | 14859 | 40 | — | 0190-sliders.js |
| polarCover | 14908 | 42 | — | 0190-sliders.js |
| overlapShare | 14950 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14990 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15021 | 1 | — | 0190-sliders.js |
| curveValue | 15022 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15043 | 23 | — | 0190-sliders.js |
| computeCurves | 15066 | 12 | — | 0190-sliders.js |
| curvesBox | 15079 | 8 | — | 0190-sliders.js |
| drawCurves | 15087 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15107 | 10 | — | 0190-sliders.js |
| openPlot | 15117 | 213 | — | 0190-sliders.js |
| openPlotWith | 15338 | 30 | — | 0190-sliders.js |
| askEngine | 15373 | 4 | — | 0190-sliders.js |
| askNumber | 15382 | 4 | — | 0190-sliders.js |
| askText | 15388 | 1 | — | 0190-sliders.js |
| withoutC | 15392 | 8 | — | 0190-sliders.js |
| applyPending | 15401 | 45 | — | 0190-sliders.js |
| compute | 15460 | 100 | — | 0190-sliders.js |
| autoView | 15560 | 58 | — | 0190-sliders.js |
| ctlRoom | 15619 | 4 | — | 0190-sliders.js |
| withoutRoom | 15624 | 5 | — | 0190-sliders.js |
| gifRoom | 15630 | 5 | — | 0190-sliders.js |
| niceStep | 15635 | 6 | — | 0190-sliders.js |
| fmt | 15642 | 7 | — | 0190-sliders.js |
| gridValues | 15651 | 8 | — | 0190-sliders.js |
| viewOk | 15660 | 4 | — | 0190-sliders.js |
| draw | 15664 | 108 | — | 0190-sliders.js |
| gripX | 15774 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15775 | 28 | — | 0190-sliders.js |
| shortValue | 15805 | 10 | — | 0190-sliders.js |
| zoom | 15815 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15846 | 134 | — | 0190-sliders.js |
| showPoint | 15980 | 22 | — | 0190-sliders.js |
| setItems | 16003 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16035 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16083 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16084 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16089 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16108 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16112 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16113 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16128 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16157 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16171 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16196 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16259 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16264 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16265 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16271 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16283 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16297 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16303 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16312 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16338 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16356 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16380 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16392 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16401 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16404 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16406 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16414 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16434 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16457 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16467 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16481 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16507 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16509 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16515 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16537 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16539 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16559 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16582 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16588 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16596 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16618 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16649 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16655 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16665 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16697 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16717 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16719 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16729 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16747 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16755 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16764 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16794 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16806 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16819 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16821 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16826 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16832 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16833 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16835 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16836 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16843 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16853 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16861 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16913 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16934 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16939 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16947 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16962 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16994 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17063 | 65 | — | 0230-area.js |
| syncAreaBox | 17129 | 8 | — | 0230-area.js |
| setAreaOpen | 17139 | 11 | — | 0230-area.js |
| revToggled | 17152 | 11 | — | 0230-area.js |
| revFailed | 17171 | 6 | — | 0230-area.js |
| revLit | 17177 | 1 | — | 0230-area.js |
| revTo3d | 17178 | 25 | — | 0230-area.js |
| revHint | 17205 | 13 | — | 0230-area.js |
| revReady | 17220 | 7 | — | 0230-area.js |
| buildShapes | 17231 | 27 | — | 0230-area.js |
| buildShapes2d | 17258 | 1 | — | 0230-area.js |
| drawShape2d | 17261 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17273 | 23 | — | 0230-area.js |
| areaG | 17296 | 1 | — | 0230-area.js |
| areaTyped | 17300 | 1 | — | 0230-area.js |
| areaPairChanged | 17301 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17373 | 16 | — | 0230-area.js |
| findCrossings | 17393 | 52 | — | 0230-area.js |
| crossingsOver | 17448 | 12 | — | 0230-area.js |
| short | 17461 | 1 | — | 0230-area.js |
| splitRoots | 17463 | 8 | — | 0230-area.js |
| computeArea | 17474 | 12 | — | 0230-area.js |
| areaNotDrawn | 17487 | 10 | — | 0230-area.js |
| areaKey | 17498 | 4 | — | 0230-area.js |
| showAreaMode | 17502 | 7 | — | 0230-area.js |
| setAreaMode | 17509 | 11 | — | 0230-area.js |
| revealArea | 17521 | 9 | — | 0230-area.js |
| computeAreaOnly | 17531 | 95 | — | 0230-area.js |
| seriesY | 17628 | 11 | — | 0230-area.js |
| drawArea | 17639 | 88 | — | 0230-area.js |
| fmtK | 17728 | 5 | — | 0230-area.js |
| revState | 17734 | 4 | — | 0230-area.js |
| revUndoable | 17738 | 12 | — | 0230-area.js |
| revRestore | 17750 | 7 | — | 0230-area.js |
| revOpen | 17758 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17777 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17778 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17780 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17785 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17797 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17800 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17813 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17828 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17877 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17884 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17891 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17902 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17925 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17946 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17960 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17970 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17974 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18029 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18031 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18177 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18204 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18295 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18441 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18473 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18486 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18502 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18503 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18505 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18517 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18530 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18537 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18541 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18552 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18758 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18775 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18941 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18959 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18962 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18986 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19006 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19013 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19038 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19051 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19117 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19230 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19265 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19278 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19308 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19330 | 1 | — | 0260-volume.js |
| shapeTo3d | 19332 | 7 | — | 0260-volume.js |
| buildVolume3d | 19339 | 146 | — | 0260-volume.js |
| volumeAuto | 19487 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19499 | 7 | — | 0260-volume.js |
| drawSphere | 19508 | 26 | — | 0260-volume.js |
| clearVolume | 19535 | 8 | — | 0260-volume.js |
| setVolumeShade | 19545 | 15 | — | 0260-volume.js |
| solidNow | 19568 | 7 | — | 0260-volume.js |
| showSolidValues | 19575 | 17 | — | 0260-volume.js |
| solidRefresh | 19593 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19598 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19605 | 30 | — | 0260-volume.js |
| volumeSetup | 19636 | 10 | — | 0260-volume.js |
| realRegion | 19656 | 10 | — | 0260-volume.js |
| findRealRegion | 19666 | 58 | — | 0260-volume.js |
| signChanges | 19725 | 9 | — | 0260-volume.js |
| polar | 19734 | 1 | — | 0260-volume.js |
| regionExpr | 19737 | 6 | — | 0260-volume.js |
| regionNumeric | 19745 | 10 | — | 0260-volume.js |
| regionDigits | 19756 | 1 | — | 0260-volume.js |
| regionExact | 19762 | 1 | — | 0260-volume.js |
| regionIntegral | 19765 | 8 | — | 0260-volume.js |
| aboutValue | 19774 | 1 | — | 0260-volume.js |
| computeVolume | 19777 | 32 | — | 0260-volume.js |
| encOffer | 19812 | 9 | — | 0260-volume.js |
| computeSurface | 19823 | 71 | — | 0260-volume.js |
| encD | 19917 | 1 | — | 0260-volume.js |
| encGrid | 19919 | 5 | — | 0260-volume.js |
| encParts | 19925 | 22 | — | 0260-volume.js |
| encEdge | 19949 | 14 | — | 0260-volume.js |
| nearSimples | 19964 | 12 | — | 0260-volume.js |
| nearSimple | 19976 | 1 | — | 0260-volume.js |
| shiftSq | 19978 | 1 | — | 0260-volume.js |
| encValues | 19980 | 1 | — | 0260-volume.js |
| encRound | 19982 | 39 | — | 0260-volume.js |
| encRect | 20023 | 33 | — | 0260-volume.js |
| encSum | 20058 | 28 | — | 0260-volume.js |
| encNumeric | 20088 | 6 | — | 0260-volume.js |
| encText | 20095 | 12 | — | 0260-volume.js |
| encExpr | 20109 | 13 | — | 0260-volume.js |
| encIntegral | 20124 | 20 | — | 0260-volume.js |
| encRegion | 20147 | 34 | — | 0260-volume.js |
| computeEnclosed | 20182 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20272 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20273 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20286 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20298 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20319 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20321 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20421 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20494 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20511 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20511 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20513 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20521 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20536 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20544 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20550 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20585 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20595 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20607 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20691 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20697 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20706 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20785 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20787 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20796 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20821 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20852 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20918 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20938 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20951 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20962 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20963 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20969 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21027 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21028 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21028 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21029 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21030 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21031 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21032 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21069 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21083 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21084 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21090 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21114 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21123 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21158 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21165 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21168 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21175 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21193 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21200 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21228 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21234 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21235 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21425 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21438 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21488 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21496 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21512 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21546 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21564 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21565 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21572 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21578 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21590 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21595 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21610 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21629 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21650 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21700 | 10 | — | 0290-3d-plot-1.js |
| labText | 21711 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21714 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21715 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21726 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21741 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21746 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21765 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21780 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21809 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21811 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21813 | 1 | — | 0290-3d-plot-1.js |
| digits | 21815 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21825 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21829 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21836 | 29 | — | 0290-3d-plot-1.js |
| digText | 21866 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21875 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21877 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21879 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21883 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21895 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21975 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21984 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22000 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22007 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22182 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22209 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22238 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22259 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22271 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22284 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22297 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22355 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22358 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22387 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22465 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22496 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22537 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22582 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22589 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22595 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22604 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22609 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22615 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22616 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22617 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22621 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22622 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22623 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22631 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22683 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22707 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22764 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22794 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22827 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22851 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22858 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22917 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22924 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23135 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23154 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23197 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23200 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23201 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23203 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23207 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23213 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23328 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23377 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23397 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23532 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23545 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23602 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23723 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23888 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23931 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24132 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24153 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24155 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24166 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24185 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24216 | 1 | — | 0310-3d-plot-3.js |
| pp | 24218 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24221 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24228 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24238 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24245 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24283 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24323 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24331 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24338 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24368 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24370 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24377 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24394 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24408 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24483 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24598 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24668 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24697 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24750 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24775 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24834 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24846 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25098 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25102 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25891 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25904 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25925 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25956 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26176 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26177 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26179 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26188 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26189 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26193 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26201 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26202 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26208 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26219 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26220 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26233 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26266 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26280 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26300 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26323 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26347 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26367 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26384 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26389 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26395 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26409 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26410 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26435 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26461 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26475 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26499 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26512 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26539 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27083 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27089 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27093 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27094 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27095 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27101 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27120 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27178 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27182 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27188 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27196 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27209 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27414 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27471 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27474 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27477 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27478 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27479 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27505 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27512 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27524 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27533 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27553 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27576 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27582 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27586 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27605 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27643 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27687 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27721 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27723 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27724 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27730 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27732 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27744 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27757 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27769 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27780 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27799 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27812 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27834 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27841 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27853 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27858 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27903 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27931 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27946 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27994 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28242 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28267 | 14 | — | 0380-user-definitions.js |
| noteNames | 28282 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28301 | 8 | — | 0380-user-definitions.js |
| noArgument | 28310 | 1 | — | 0380-user-definitions.js |
| savedForm | 28312 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28317 | 30 | — | 0380-user-definitions.js |
| renameDef | 28351 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28362 | 5 | — | 0380-user-definitions.js |
| defsNow | 28412 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28418 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28434 | 1 | — | 0380-user-definitions.js |
| openDefs | 28435 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28590 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28598 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28617 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28652 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28663 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28664 | 5 | — | 0400-history-search-selection.js |
| againFor | 28672 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28679 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28686 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28696 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28700 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28748 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28760 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28781 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28793 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28806 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28819 | 1 | — | 0400-history-search-selection.js |
| selParts | 28823 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28832 | 46 | — | 0400-history-search-selection.js |
| selKey | 28883 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28884 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28908 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 28937 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28945 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28974 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28981 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28995 | 15 | — | 0400-history-search-selection.js |
| putSum | 29011 | 37 | — | 0400-history-search-selection.js |
| selMore | 29048 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29086 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29091 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29103 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29104 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29120 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29129 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29167 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29181 | 7 | — | 0410-memory-keys.js |
| showMemory | 29188 | 12 | — | 0410-memory-keys.js |
| memOp | 29206 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29226 | 1 | — | 0410-memory-keys.js |
| memRecall | 29235 | 3 | — | 0410-memory-keys.js |
| memAdd | 29240 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29314 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29319 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29334 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29352 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29367 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29384 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29389 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29406 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29416 | 5 | — | 0420-what-is-new.js |
| CARDS | 29423 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29434 | 5 | — | 0420-what-is-new.js |
| closeNews | 29441 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29442 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29486 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29509 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29510 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29513 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29524 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29526 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29554 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29560 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29568 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29573 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29582 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29632 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29634 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29650 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29660 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29670 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29678 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29680 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29701 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29723 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29741 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29750 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29767 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29770 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29776 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29785 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29795 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29806 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29831 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29835 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29842 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29863 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29864 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29878 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29884 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29890 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29905 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30009 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30016 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30044 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30050 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30059 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30066 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30073 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30079 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30084 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30089 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30090 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30091 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30100 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30105 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30116 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30123 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30147 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30150 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30164 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30165 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30174 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30205 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30215 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30220 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30223 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30226 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30230 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30241 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30260 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30514 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30531 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30533 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30541 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30545 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30552 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30561 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30568 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30575 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30598 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30599 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30603 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30615 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30629 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30691 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30724 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30811 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30828 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30833 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30839 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30877 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30879 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30881 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30884 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30891 | 1 | — | 0440-everyday-calculations.js |
| grown | 30894 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30899 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31013 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31015 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31055 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31062 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31064 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31067 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31067 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31069 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31071 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31078 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31078 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31080 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31081 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31082 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31084 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31086 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31099 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31103 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31104 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31108 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31168 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31176 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31183 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31198 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31262 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31361 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31435 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31486 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31563 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31607 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31617 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31679 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31686 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31688 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31708 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31709 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31710 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31712 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31715 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31716 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31762 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31777 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31781 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31787 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31793 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31840 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31856 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31858 | 5 | — | 0460-statistics-1.js |
| statNum | 31864 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31879 | 5 | — | 0460-statistics-1.js |
| statVal | 31888 | 4 | — | 0460-statistics-1.js |
| statPlain | 31900 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31911 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31923 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31935 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31948 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31955 | 4 | — | 0460-statistics-1.js |
| statMedian | 31965 | 1 | — | 0460-statistics-1.js |
| statSum | 31969 | 5 | — | 0460-statistics-1.js |
| statDevs | 31976 | 4 | — | 0460-statistics-1.js |
| statOne | 31981 | 17 | — | 0460-statistics-1.js |
| allSame | 32001 | 1 | — | 0460-statistics-1.js |
| statLine | 32004 | 17 | — | 0460-statistics-1.js |
| statR2 | 32024 | 9 | — | 0460-statistics-1.js |
| statModels | 32034 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32159 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32173 | 1 | — | 0460-statistics-1.js |
| notePut | 32174 | 1 | — | 0460-statistics-1.js |
| noteSum | 32175 | 1 | — | 0460-statistics-1.js |
| cellPut | 32178 | 1 | — | 0460-statistics-1.js |
| cellSum | 32179 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32180 | 21 | — | 0460-statistics-1.js |
| slipKey | 32229 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32231 | 155 | — | 0460-statistics-1.js |
| importDecode | 32403 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32421 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32442 | 7 | — | 0460-statistics-1.js |
| importParse | 32450 | 33 | — | 0460-statistics-1.js |
| importFailText | 32483 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32497 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32512 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32588 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32612 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32618 | 2 | — | 0460-statistics-1.js |
| noteWord | 32622 | 1 | — | 0460-statistics-1.js |
| noteUses | 32624 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32638 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33351 | 9 | — | 0470-statistics-2.js |
| DISTS | 33361 | 7 | — | 0470-statistics-2.js |
| distCheck | 33370 | 7 | — | 0470-statistics-2.js |
| distPdf | 33378 | 14 | — | 0470-statistics-2.js |
| distMoments | 33413 | 7 | — | 0470-statistics-2.js |
| distRange | 33420 | 8 | — | 0470-statistics-2.js |
| distExpr | 33434 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33449 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33469 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33512 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33540 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33556 | 8 | — | 0470-statistics-2.js |
| tickNum | 33564 | 1 | — | 0470-statistics-2.js |
| binStep | 33568 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33579 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33581 | 1 | — | 0470-statistics-2.js |
| statsNow | 33587 | 1 | — | 0470-statistics-2.js |
| statsWith | 33594 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33606 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33629 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33643 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34399 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34405 | 5 | — | 0470-statistics-2.js |
| unitKind | 34423 | 1 | — | 0470-statistics-2.js |
| convUnits | 34426 | 1 | — | 0470-statistics-2.js |
| unitShort | 34428 | 1 | — | 0470-statistics-2.js |
| unitName | 34430 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34432 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34433 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34435 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34437 | 4 | — | 0470-statistics-2.js |
| plainText | 34447 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34449 | 6 | — | 0470-statistics-2.js |
| currencySign | 34456 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34463 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34469 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34471 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34474 | 1 | — | 0470-statistics-2.js |
| unitParts | 34476 | 13 | — | 0470-statistics-2.js |
| unitWords | 34490 | 1 | — | 0470-statistics-2.js |
| unitFind | 34492 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34514 | 33 | — | 0470-statistics-2.js |
| openConverter | 34549 | 5 | — | 0470-statistics-2.js |
| convertPane | 34561 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34568 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35032 | 7 | — | 0480-tools-1.js |
| toolTexts | 35044 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35057 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35066 | 4 | — | 0480-tools-1.js |
| toolMoment | 35075 | 1 | — | 0480-tools-1.js |
| toolCopy | 35076 | 1 | — | 0480-tools-1.js |
| toolKeep | 35077 | 1 | — | 0480-tools-1.js |
| toolMemo | 35079 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35080 | 1 | — | 0480-tools-1.js |
| itApi | 35081 | 8 | — | 0480-tools-1.js |
| loadCAD | 35090 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35096 | 4 | — | 0480-tools-1.js |
| cadApi | 35100 | 12 | — | 0480-tools-1.js |
| openCAD | 35112 | 4 | — | 0480-tools-1.js |
| pickCad | 35118 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35143 | 8 | — | 0480-tools-1.js |
| cadArrived | 35151 | 26 | — | 0480-tools-1.js |
| loadAR | 35178 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35181 | 4 | — | 0480-tools-1.js |
| arApi | 35187 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35194 | 3 | — | 0480-tools-1.js |
| loadTech | 35200 | 4 | — | 0480-tools-1.js |
| jsonOf | 35204 | 1 | — | 0480-tools-1.js |
| techApi | 35205 | 23 | — | 0480-tools-1.js |
| openTech | 35228 | 3 | — | 0480-tools-1.js |
| openToolLine | 35232 | 1 | — | 0480-tools-1.js |
| itKindOf | 35237 | 17 | — | 0480-tools-1.js |
| itWork | 35254 | 4 | — | 0480-tools-1.js |
| itPreview | 35259 | 8 | — | 0480-tools-1.js |
| itCommit | 35268 | 13 | — | 0480-tools-1.js |
| updateItBand | 35284 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35300 | 3 | — | 0480-tools-1.js |
| useTool | 35303 | 12 | — | 0480-tools-1.js |
| toolRow | 35315 | 5 | — | 0480-tools-1.js |
| openTools | 35321 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35391 | 2 | — | 0480-tools-1.js |
| PV | 35394 | 23 | — | 0480-tools-1.js |
| PHYS | 35419 | 146 | — | 0480-tools-1.js |
| typedSig | 35567 | 8 | — | 0480-tools-1.js |
| sigRound | 35579 | 17 | — | 0480-tools-1.js |
| unitShow | 35597 | 1 | — | 0480-tools-1.js |
| supNum | 35598 | 1 | — | 0480-tools-1.js |
| unitDim | 35601 | 8 | — | 0480-tools-1.js |
| closedExpr | 35612 | 1 | — | 0480-tools-1.js |
| physValue | 35613 | 16 | — | 0480-tools-1.js |
| physParse | 35630 | 6 | — | 0480-tools-1.js |
| physAsk | 35649 | 1 | — | 0480-tools-1.js |
| physGate | 35651 | 25 | — | 0480-tools-1.js |
| physSolve | 35676 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35728 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35925 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35926 | 1 | — | 0480-tools-1.js |
| prRng | 35929 | 5 | — | 0480-tools-1.js |
| prGcd | 35934 | 1 | — | 0480-tools-1.js |
| prQ | 35935 | 1 | — | 0480-tools-1.js |
| prQtext | 35936 | 1 | — | 0480-tools-1.js |
| prPoly | 35939 | 9 | — | 0480-tools-1.js |
| prMake | 35949 | 75 | — | 0480-tools-1.js |
| prSteps | 36025 | 1 | — | 0480-tools-1.js |
| prAsk | 36026 | 6 | — | 0480-tools-1.js |
| prAnswer | 36033 | 8 | — | 0480-tools-1.js |
| prParts | 36042 | 7 | — | 0480-tools-1.js |
| prJudge | 36050 | 23 | — | 0480-tools-1.js |
| prHint | 36074 | 11 | — | 0480-tools-1.js |
| prRedo | 36085 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36086 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36087 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36091 | 2 | — | 0480-tools-1.js |
| prIsIT | 36093 | 1 | — | 0480-tools-1.js |
| prSub | 36094 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36095 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36096 | 76 | — | 0480-tools-1.js |
| prAskIT | 36172 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36198 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36210 | 18 | — | 0480-tools-1.js |
| prHintIT | 36229 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36257 | 32 | — | 0480-tools-1.js |
| itGoName | 36405 | 6 | — | 0490-tools-2.js |
| itGo | 36411 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36416 | 23 | — | 0490-tools-2.js |
| openITIndex | 36439 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36453 | 13 | — | 0490-tools-2.js |
| prPrint | 36466 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36476 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36586 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36670 | 1 | — | 0490-tools-2.js |
| cardOf | 36679 | 1 | — | 0490-tools-2.js |
| levelName | 36680 | 1 | — | 0490-tools-2.js |
| openLearn | 36681 | 31 | — | 0490-tools-2.js |
| cardGraph | 36713 | 37 | — | 0490-tools-2.js |
| cardExample | 36754 | 18 | — | 0490-tools-2.js |
| cardSection | 36772 | 1 | — | 0490-tools-2.js |
| symLearned | 36789 | 1 | — | 0490-tools-2.js |
| symDictInto | 36790 | 25 | — | 0490-tools-2.js |
| symExample | 36819 | 7 | — | 0490-tools-2.js |
| symSlider | 36827 | 28 | — | 0490-tools-2.js |
| openSymCard | 36856 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36883 | 33 | — | 0490-tools-2.js |
| openCard | 36917 | 35 | — | 0490-tools-2.js |
| autoArgs | 36953 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36954 | 27 | — | 0490-tools-2.js |
| keyWhere | 36985 | 8 | — | 0490-tools-2.js |
| howShown | 36993 | 1 | — | 0490-tools-2.js |
| howGo | 36994 | 1 | — | 0490-tools-2.js |
| howRow | 36995 | 9 | — | 0490-tools-2.js |
| cardForLine | 37005 | 24 | — | 0490-tools-2.js |
| cardKeys | 37030 | 1 | — | 0490-tools-2.js |
| cardHow | 37035 | 7 | — | 0490-tools-2.js |
| lsE | 37043 | 1 | — | 0490-tools-2.js |
| lsS | 37044 | 1 | — | 0490-tools-2.js |
| ownText | 37046 | 1 | — | 0490-tools-2.js |
| lessonFill | 37057 | 10 | — | 0490-tools-2.js |
| prHow | 37069 | 1 | — | 0490-tools-2.js |
| unitSheet | 37072 | 10 | — | 0490-tools-2.js |
| newestLine | 37085 | 1 | — | 0490-tools-2.js |
| openToolId | 37086 | 1 | — | 0490-tools-2.js |
| open3dTry | 37088 | 7 | — | 0490-tools-2.js |
| needLine | 37095 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37096 | 36 | — | 0490-tools-2.js |
| openAppCard | 37132 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37151 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37156 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37164 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37174 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37208 | 8 | — | 0500-lists.js |
| openLists | 37216 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37240 | 2 | — | 0510-result-actions.js |
| copyActs | 37242 | 1 | — | 0510-result-actions.js |
| valueSheet | 37243 | 6 | — | 0510-result-actions.js |
| resultSheet | 37257 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37270 | 7 | — | 0510-result-actions.js |
| keepResult | 37285 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37295 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37476 | 24 | — | 0520-settings.js |
| openSettings | 37500 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37709 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37751 | 1 | — | 0520-settings.js |
| updateChips | 37752 | 12 | — | 0520-settings.js |
| fitBar | 37772 | 6 | — | 0520-settings.js |
| fitEntry | 37797 | 33 | — | 0520-settings.js |
| fieldInSight | 37832 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37842 | 10 | — | 0520-settings.js |
| precisionOther | 37853 | 6 | — | 0520-settings.js |
| cycle | 37859 | 7 | — | 0520-settings.js |
| quickNow | 37870 | 1 | — | 0520-settings.js |
| quickSheet | 37871 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37893 | 6 | — | 0520-settings.js |
| saveSettings | 37904 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37922 | 5 | — | 0530-about.js |
| shareApp | 37928 | 6 | — | 0530-about.js |
| sendFeedback | 37936 | 9 | — | 0530-about.js |
| openAbout | 37945 | 53 | — | 0530-about.js |
| loadLicenses | 37999 | 10 | — | 0530-about.js |
| openLicenses | 38009 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38038 | 1 | — | 0540-pro.js |
| proPrompt | 38044 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38081 | 5 | — | 0540-pro.js |
| openTerms | 38089 | 1 | — | 0540-pro.js |
| cautionLine | 38095 | 4 | — | 0540-pro.js |
| joinSentences | 38100 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38105 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38117 | 1 | — | 0540-pro.js |
| PRO_LINE | 38119 | 24 | — | 0540-pro.js |
| PRO_INFO | 38144 | 32 | — | 0540-pro.js |
| proFeatures | 38180 | 7 | — | 0540-pro.js |
| proIco | 38210 | 6 | — | 0540-pro.js |
| freeFeatures | 38217 | 6 | — | 0540-pro.js |
| openPro | 38223 | 7 | — | 0540-pro.js |
| proStrip | 38234 | 18 | — | 0540-pro.js |
| fillPro | 38252 | 78 | — | 0540-pro.js |
| buyPro | 38330 | 4 | — | 0540-pro.js |
| restorePro | 38334 | 5 | — | 0540-pro.js |
| proChanged | 38340 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38356 | 30 | — | 0550-export.js |
| plainNumber | 38391 | 4 | — | 0550-export.js |
| clearHistImport | 38403 | 4 | histImport | 0550-export.js |
| importHistory | 38407 | 6 | histImport | 0550-export.js |
| csvContext | 38428 | 6 | — | 0550-export.js |
| readContext | 38434 | 13 | — | 0550-export.js |
| mapSnapshot | 38447 | 1 | — | 0550-export.js |
| fitFormOk | 38452 | 1 | — | 0550-export.js |
| histArith | 38453 | 1 | — | 0550-export.js |
| histValueOk | 38454 | 1 | — | 0550-export.js |
| saysExact | 38457 | 1 | — | 0550-export.js |
| keptValueOk | 38458 | 1 | — | 0550-export.js |
| histDec | 38466 | 1 | — | 0550-export.js |
| histValueCell | 38485 | 1 | — | 0550-export.js |
| histSolFits | 38488 | 9 | — | 0550-export.js |
| histValueFits | 38500 | 21 | — | 0550-export.js |
| histToolFromFile | 38525 | 15 | — | 0550-export.js |
| exprForm | 38544 | 1 | — | 0550-export.js |
| histKeyExpr | 38545 | 1 | — | 0550-export.js |
| histFromComma | 38547 | 7 | — | 0550-export.js |
| histFromFile | 38558 | 6 | — | 0550-export.js |
| histExprFromFile | 38567 | 4 | — | 0550-export.js |
| histMinute | 38573 | 1 | — | 0550-export.js |
| histFileSame | 38586 | 23 | — | 0550-export.js |
| histAnswerKey | 38612 | 6 | — | 0550-export.js |
| histSameLine | 38621 | 2 | — | 0550-export.js |
| renumberRead | 38627 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38642 | 6 | — | 0550-export.js |
| parseHistoryFile | 38649 | 102 | — | 0550-export.js |
| histCsvKey | 38777 | 1 | — | 0550-export.js |
| readHistoryFile | 38786 | 85 | histPinned | 0550-export.js |
| historyFileText | 38875 | 1 | — | 0550-export.js |
| exportHistory | 38878 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38902 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38907 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38915 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38925 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38931 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38940 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38958 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38988 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39011 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39023 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39034 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39075 | 7 | — | 0570-back-pause.js |
| resetKeys | 39086 | 5 | — | 0570-back-pause.js |
| resetSheet | 39091 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39116 | 12 | — | 0570-back-pause.js |
| undoReady | 39130 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39134 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39136 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39139 | 7 | — | 0570-back-pause.js |
| resetAll | 39146 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39176 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39185 | 23 | — | 0570-back-pause.js |
| defsOf | 39208 | 1 | — | 0570-back-pause.js |
| namesGone | 39210 | 10 | — | 0570-back-pause.js |
| putBackLater | 39223 | 7 | — | 0570-back-pause.js |
| lostSheet | 39232 | 10 | — | 0570-back-pause.js |
| resetUndo | 39242 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39303 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39312 | 4 | — | 0570-back-pause.js |
| plainObj | 39316 | 1 | — | 0570-back-pause.js |
| keptInner | 39318 | 1 | — | 0570-back-pause.js |
| nameOk | 39320 | 1 | — | 0570-back-pause.js |
| textOk | 39321 | 1 | — | 0570-back-pause.js |
| defVarOk | 39322 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39323 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39326 | 2 | — | 0570-back-pause.js |
| backupValue | 39329 | 57 | — | 0570-back-pause.js |
| backupCheck | 39389 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39438 | 4 | — | 0570-back-pause.js |
| utf8Size | 39463 | 10 | — | 0570-back-pause.js |
| megabytes | 39473 | 1 | — | 0570-back-pause.js |
| groupedInt | 39474 | 1 | — | 0570-back-pause.js |
| backupOver | 39476 | 35 | — | 0570-back-pause.js |
| backupData | 39512 | 24 | — | 0570-back-pause.js |
| backupExport | 39536 | 31 | — | 0570-back-pause.js |
| backupSaved | 39568 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39582 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39600 | 13 | — | 0570-back-pause.js |
| backupArrived | 39614 | 7 | — | 0570-back-pause.js |
| backupSheet | 39622 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39652 | 1 | — | 0570-back-pause.js |
| defineEach | 39654 | 13 | — | 0570-back-pause.js |
| backupApply | 39667 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39718 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39719 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39752 | 3 | — | 0580-boot.js |
| activeSkin | 39755 | 1 | — | 0580-boot.js |
| skinFace | 39757 | 6 | — | 0580-boot.js |
| openSettingAt | 39764 | 8 | — | 0580-boot.js |
| openThemes | 39773 | 5 | — | 0580-boot.js |
| closeSkinTip | 39783 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39784 | 21 | skinTip | 0580-boot.js |
| tellBars | 39808 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39818 | 7 | — | 0580-boot.js |
| addKeyHint | 39826 | 4 | — | 0580-boot.js |
| syncKeyHints | 39830 | 6 | — | 0580-boot.js |
| fitKeyHints | 39838 | 13 | — | 0580-boot.js |
| applyTheme | 39852 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39883 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39908 | 18 | — | 0580-boot.js |
| chooseLanguage | 39929 | 5 | — | 0580-boot.js |
| langAutoLabel | 39935 | 5 | — | 0580-boot.js |
| langAutoNote | 39940 | 1 | — | 0580-boot.js |
| setLanguage | 39941 | 27 | — | 0580-boot.js |
| laterScript | 39997 | 23 | — | 0580-boot.js |
| holdTaps | 40022 | 18 | — | 0580-boot.js |
| readKatex | 40041 | 19 | — | 0580-boot.js |
| wordsMoved | 40064 | 7 | — | 0580-boot.js |
| afterStart | 40071 | 1 | — | 0580-boot.js |
| boot | 40072 | 38 | — | 0580-boot.js |
| startEngine | 40112 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40114 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40161 | 7 | — | 0580-boot.js |
