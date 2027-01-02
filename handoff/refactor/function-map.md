# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,167、ページの関数の一番上の関数 1,845、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25090 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33616 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32611 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26525 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5937 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34541 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30216 | 257 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24834 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27980 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15113 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37473 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18539 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27195 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23919 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9937 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21223 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35701 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22912 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21995 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18762 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12482 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23711 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32204 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28421 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19326 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35392 | 146 | tools | 0480-tools-1.js |
| revShells | 18018 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18282 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5235 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15833 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12652 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1908 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1729 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11678 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1915 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2425 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28602 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9064 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28745 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32483 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1912 | 63 | 2 | keepLine, releaseKept |
| histSel | 1889 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1917 | 8 | 2 | liveCell, liveCellOff |
| page | 2193 | 8 | 2 | setPage, settingsChanged |
| sugData | 13844 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1891 | 5 | 2 | memAdd, memOp |
| backupTip | 39690 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1889 | 4 | 2 | closeNews, showNews |
| fromBand | 1918 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5859 | 4 | 2 | commit, commitWork |
| stopping | 5859 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39755 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1917 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3677 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5859 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13165 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13844 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38373 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38995 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3677 | 13 | 1 | tryEngine |
| ansNos | 1747 | 10 | 1 | setAnsNos |
| PRO | 1287 | 6 | 1 | proChanged |
| dualKeys | 2425 | 6 | 1 | applyDualKeys |
| rpnKeys | 2380 | 5 | 1 | buildKeypad |
| digitsSeen | 29625 | 4 | 1 | digitsMark |
| histQuery | 1889 | 3 | 1 | closeHistSearch |
| histReveal | 1921 | 3 | 1 | revealHistLine |
| histTouching | 1931 | 3 | 1 | histTouchEnd |
| pinch | 2042 | 3 | 1 | bindPinch |
| engineName | 37885 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2539 | 2 | 1 | progBand |
| rpnEl | 2739 | 2 | 1 | rpnPaint |
| previewTimer | 3677 | 2 | 1 | exprChanged |
| busyTimer | 5859 | 2 | 1 | commitWork |
| flashTimer | 6230 | 2 | 1 | flashRecorded |
| iRad | 16248 | 2 | 1 | computeCurveSolid |
| engineError | 37885 | 2 | 1 | tryEngine |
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
| tableIn | 7611 | 19 | — | 0110-giac-2.js |
| splitRow | 7630 | 1 | — | 0110-giac-2.js |
| pasteValue | 7646 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7654 | 10 | — | 0110-giac-2.js |
| pastedValues | 7665 | 7 | — | 0110-giac-2.js |
| pastedCells | 7673 | 8 | — | 0110-giac-2.js |
| pasteText | 7683 | 6 | — | 0110-giac-2.js |
| clipApi | 7692 | 1 | — | 0110-giac-2.js |
| clipShow | 7695 | 4 | — | 0110-giac-2.js |
| clipLook | 7699 | 8 | — | 0110-giac-2.js |
| clipPaste | 7707 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7720 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7789 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7798 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7827 | 27 | — | 0110-giac-2.js |
| parseBlock | 7855 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7869 | 21 | — | 0110-giac-2.js |
| formPaste | 7890 | 28 | — | 0110-giac-2.js |
| splitTop | 7920 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7931 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7974 | 9 | — | 0110-giac-2.js |
| hasX | 7989 | 1 | — | 0110-giac-2.js |
| r6 | 7990 | 1 | — | 0110-giac-2.js |
| eqVars | 7991 | 4 | — | 0110-giac-2.js |
| formGraphable | 7995 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8015 | 12 | — | 0110-giac-2.js |
| around | 8027 | 1 | — | 0110-giac-2.js |
| pairText | 8029 | 1 | — | 0110-giac-2.js |
| formGraph | 8030 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8114 | 11 | — | 0120-giac-3.js |
| plotSystem | 8126 | 15 | — | 0120-giac-3.js |
| matrixRows | 8152 | 15 | — | 0120-giac-3.js |
| graphRoute | 8167 | 39 | — | 0120-giac-3.js |
| graphOf | 8206 | 23 | — | 0120-giac-3.js |
| graphLabel | 8230 | 2 | — | 0120-giac-3.js |
| plottable | 8237 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8249 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8266 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8273 | 1 | — | 0120-giac-3.js |
| beforeClose | 8275 | 4 | — | 0120-giac-3.js |
| selectBox | 8281 | 17 | — | 0120-giac-3.js |
| firstPart | 8300 | 1 | — | 0120-giac-3.js |
| referenceParts | 8314 | 1 | — | 0120-giac-3.js |
| referenceText | 8315 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8316 | 1 | — | 0120-giac-3.js |
| lineRefs | 8318 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8319 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8346 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8368 | 1 | — | 0120-giac-3.js |
| asValue | 8371 | 1 | — | 0120-giac-3.js |
| refsPut | 8373 | 23 | — | 0120-giac-3.js |
| putAns | 8402 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8413 | 1 | — | 0120-giac-3.js |
| isOwnName | 8424 | 1 | — | 0120-giac-3.js |
| ansApart | 8425 | 1 | — | 0120-giac-3.js |
| ansFixed | 8426 | 12 | — | 0120-giac-3.js |
| ansNot | 8438 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8453 | 1 | — | 0120-giac-3.js |
| hasConstant | 8486 | 4 | — | 0120-giac-3.js |
| madeFunction | 8491 | 1 | — | 0120-giac-3.js |
| rowValue | 8493 | 10 | — | 0120-giac-3.js |
| wrapValue | 8508 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8511 | 7 | — | 0120-giac-3.js |
| roundHowText | 8519 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8525 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8531 | 1 | — | 0120-giac-3.js |
| sureZeros | 8536 | 6 | — | 0120-giac-3.js |
| endsOf | 8543 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8547 | 1 | — | 0120-giac-3.js |
| farFrom | 8549 | 8 | — | 0120-giac-3.js |
| halfUlp | 8558 | 1 | — | 0120-giac-3.js |
| keptValue | 8566 | 11 | — | 0120-giac-3.js |
| applyUnc | 8579 | 1 | — | 0120-giac-3.js |
| settlePM | 8584 | 1 | — | 0120-giac-3.js |
| settleUnc | 8589 | 24 | — | 0120-giac-3.js |
| pmRight | 8630 | 1 | — | 0120-giac-3.js |
| lossKind | 8631 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8646 | 1 | — | 0120-giac-3.js |
| lossFound | 8650 | 18 | — | 0120-giac-3.js |
| settleLoss | 8670 | 35 | — | 0120-giac-3.js |
| lossPreview | 8707 | 6 | — | 0120-giac-3.js |
| decParts | 8715 | 1 | — | 0120-giac-3.js |
| sigDigits | 8717 | 1 | — | 0120-giac-3.js |
| roundSig | 8719 | 1 | — | 0120-giac-3.js |
| decAgree | 8721 | 1 | — | 0120-giac-3.js |
| curPrecision | 8723 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8727 | 1 | — | 0120-giac-3.js |
| ansBack | 8743 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8760 | 1 | — | 0120-giac-3.js |
| bigGet | 8766 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8769 | 1 | — | 0120-giac-3.js |
| bigTried | 8770 | 1 | — | 0120-giac-3.js |
| hpGet | 8771 | 1 | — | 0120-giac-3.js |
| selUnc | 8775 | 5 | — | 0120-giac-3.js |
| lineUsable | 8781 | 1 | — | 0120-giac-3.js |
| refApprox | 8783 | 7 | — | 0120-giac-3.js |
| refineRefs | 8794 | 36 | — | 0120-giac-3.js |
| askExact | 8840 | 8 | — | 0120-giac-3.js |
| askValue | 8848 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8864 | 23 | — | 0120-giac-3.js |
| knowSure | 8889 | 26 | — | 0120-giac-3.js |
| sureRefs | 8916 | 6 | — | 0120-giac-3.js |
| lineAgain | 8927 | 1 | — | 0120-giac-3.js |
| ungrouped | 8928 | 1 | — | 0120-giac-3.js |
| bigExact | 8929 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8970 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8982 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8988 | 4 | — | 0120-giac-3.js |
| insertResult | 8993 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9031 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9040 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9042 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9048 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9049 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9057 | 1 | — | 0120-giac-3.js |
| renderHistory | 9065 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9104 | 6 | — | 0120-giac-3.js |
| drawOlder | 9110 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9127 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9131 | 12 | — | 0120-giac-3.js |
| seenExpr | 9144 | 1 | — | 0120-giac-3.js |
| historyItem | 9146 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9211 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9237 | 16 | — | 0120-giac-3.js |
| oneItems | 9260 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9261 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9262 | 11 | — | 0120-giac-3.js |
| oneLines | 9273 | 19 | — | 0120-giac-3.js |
| edgeFade | 9294 | 6 | — | 0120-giac-3.js |
| fadeSel | 9304 | 1 | — | 0120-giac-3.js |
| fadesIn | 9305 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9318 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9331 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9365 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9387 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9388 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9396 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9431 | 1 | — | 0120-giac-3.js |
| historyMenu | 9432 | 93 | — | 0120-giac-3.js |
| functionOfX | 9527 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9536 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9551 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9610 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9620 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9632 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9647 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9652 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9665 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9667 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9680 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9683 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9704 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9710 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9711 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9718 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9748 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9749 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9753 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9771 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9889 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9937 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10126 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10189 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10224 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10245 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11359 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11373 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11376 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11382 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11383 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11400 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11404 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11405 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11417 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11427 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11489 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11529 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11662 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11699 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11706 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11707 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11719 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11720 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11721 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11722 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11728 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11757 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11764 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11776 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11785 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11801 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11855 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11896 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11905 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11914 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11923 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11933 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11949 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11957 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11963 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11979 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11983 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11995 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11996 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11998 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12001 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12007 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12023 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12024 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12026 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12033 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12054 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12065 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12076 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12099 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12109 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12119 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12126 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12134 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12135 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12184 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12188 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12200 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12254 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12266 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12284 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12285 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12286 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12286 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12286 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12290 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12301 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12302 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12308 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12325 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12332 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12343 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12351 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12379 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12381 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12395 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12410 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12443 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12457 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12464 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12465 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12477 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12482 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12644 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12655 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12673 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12682 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12703 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12709 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12730 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12736 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12746 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12761 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12794 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12799 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12838 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12866 | 4 | — | 0150-a-line-of-the.js |
| layers | 12870 | 17 | — | 0150-a-line-of-the.js |
| panel | 12889 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12934 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13009 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13040 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13057 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13108 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13138 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13166 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13171 | 14 | — | 0160-examples.js |
| runStarter | 13185 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13195 | 1 | — | 0160-examples.js |
| useExample | 13337 | 4 | — | 0160-examples.js |
| openExamples | 13341 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13377 | 8 | — | 0170-catalogs.js |
| readCatalog | 13392 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13458 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13466 | 7 | — | 0170-catalogs.js |
| catName | 13514 | 1 | — | 0170-catalogs.js |
| openCatalog | 13684 | 67 | — | 0170-catalogs.js |
| localName | 13756 | 8 | — | 0170-catalogs.js |
| catalogRow | 13764 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13804 | 6 | — | 0170-catalogs.js |
| argSep | 13812 | 1 | — | 0170-catalogs.js |
| syntaxText | 13813 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13824 | 4 | — | 0170-catalogs.js |
| useItem | 13828 | 5 | — | 0170-catalogs.js |
| unitText | 13871 | 5 | — | 0170-catalogs.js |
| loadSugData | 13876 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13883 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13911 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13927 | 15 | — | 0170-catalogs.js |
| unitsIn | 13944 | 14 | — | 0170-catalogs.js |
| unitNote | 13958 | 1 | — | 0170-catalogs.js |
| conversionChips | 13998 | 13 | — | 0170-catalogs.js |
| nameChips | 14013 | 40 | — | 0170-catalogs.js |
| ownChips | 14054 | 7 | — | 0170-catalogs.js |
| unitCategory | 14062 | 4 | — | 0170-catalogs.js |
| showSuggest | 14066 | 11 | — | 0170-catalogs.js |
| applySuggest | 14078 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14104 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14146 | 62 | — | 0170-catalogs.js |
| argContext | 14214 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14232 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14269 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14303 | 1 | — | 0180-plot.js |
| topParts | 14305 | 12 | — | 0180-plot.js |
| topEquals | 14318 | 9 | — | 0180-plot.js |
| polarText | 14328 | 1 | — | 0180-plot.js |
| lineItems | 14330 | 28 | — | 0180-plot.js |
| equal2dKey | 14362 | 1 | — | 0180-plot.js |
| equal2dFor | 14363 | 9 | — | 0180-plot.js |
| plotItems | 14372 | 7 | — | 0180-plot.js |
| itemDefines | 14382 | 1 | — | 0180-plot.js |
| boxKind | 14397 | 1 | — | 0180-plot.js |
| tRange | 14399 | 1 | — | 0180-plot.js |
| sampleCurve | 14401 | 28 | — | 0180-plot.js |
| marchCells | 14431 | 48 | — | 0180-plot.js |
| gridAxis | 14479 | 1 | — | 0180-plot.js |
| computeImplicit | 14481 | 50 | — | 0180-plot.js |
| implicitWindow | 14532 | 8 | — | 0180-plot.js |
| shownExpr | 14543 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14555 | 1 | — | 0190-sliders.js |
| fkLetters | 14558 | 4 | — | 0190-sliders.js |
| sliderLetters | 14562 | 10 | — | 0190-sliders.js |
| withSliders | 14573 | 4 | — | 0190-sliders.js |
| sliderOf | 14580 | 9 | — | 0190-sliders.js |
| sliderSet | 14589 | 5 | — | 0190-sliders.js |
| sliderValues | 14594 | 5 | — | 0190-sliders.js |
| sliderShown | 14599 | 1 | — | 0190-sliders.js |
| sliderBox | 14602 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14730 | 22 | — | 0190-sliders.js |
| sliderGif | 14754 | 39 | — | 0190-sliders.js |
| frameWithBand | 14794 | 12 | — | 0190-sliders.js |
| closedCurve | 14808 | 6 | — | 0190-sliders.js |
| selfCrossings | 14820 | 35 | — | 0190-sliders.js |
| crossesItself | 14855 | 40 | — | 0190-sliders.js |
| polarCover | 14904 | 42 | — | 0190-sliders.js |
| overlapShare | 14946 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14986 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15017 | 1 | — | 0190-sliders.js |
| curveValue | 15018 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15039 | 23 | — | 0190-sliders.js |
| computeCurves | 15062 | 12 | — | 0190-sliders.js |
| curvesBox | 15075 | 8 | — | 0190-sliders.js |
| drawCurves | 15083 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15103 | 10 | — | 0190-sliders.js |
| openPlot | 15113 | 213 | — | 0190-sliders.js |
| openPlotWith | 15334 | 30 | — | 0190-sliders.js |
| askEngine | 15369 | 4 | — | 0190-sliders.js |
| askNumber | 15378 | 4 | — | 0190-sliders.js |
| askText | 15384 | 1 | — | 0190-sliders.js |
| withoutC | 15388 | 8 | — | 0190-sliders.js |
| applyPending | 15397 | 45 | — | 0190-sliders.js |
| compute | 15456 | 100 | — | 0190-sliders.js |
| autoView | 15556 | 50 | — | 0190-sliders.js |
| ctlRoom | 15607 | 4 | — | 0190-sliders.js |
| withoutRoom | 15612 | 5 | — | 0190-sliders.js |
| gifRoom | 15618 | 5 | — | 0190-sliders.js |
| niceStep | 15623 | 6 | — | 0190-sliders.js |
| fmt | 15630 | 7 | — | 0190-sliders.js |
| gridValues | 15639 | 8 | — | 0190-sliders.js |
| viewOk | 15648 | 4 | — | 0190-sliders.js |
| draw | 15652 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15763 | 27 | — | 0190-sliders.js |
| shortValue | 15792 | 10 | — | 0190-sliders.js |
| zoom | 15802 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15833 | 134 | — | 0190-sliders.js |
| showPoint | 15967 | 22 | — | 0190-sliders.js |
| setItems | 15990 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16022 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16070 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16071 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16076 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16095 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16099 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16100 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16115 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16144 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16158 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16183 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16246 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16251 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16252 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16254 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16258 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16270 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16284 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16290 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16299 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16325 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16343 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16367 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16379 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16388 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16393 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16401 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16421 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16444 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16452 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16454 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16468 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16494 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16496 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16502 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16524 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16526 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16546 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16569 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16575 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16583 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16605 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16636 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16642 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16652 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16684 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16704 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16706 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16716 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16734 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16742 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16751 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16781 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16793 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16806 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16808 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16813 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16819 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16820 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16822 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16823 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16830 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16840 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16848 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16900 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16921 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16926 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16934 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16949 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16981 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17050 | 65 | — | 0230-area.js |
| syncAreaBox | 17116 | 8 | — | 0230-area.js |
| setAreaOpen | 17126 | 11 | — | 0230-area.js |
| revToggled | 17139 | 11 | — | 0230-area.js |
| revFailed | 17158 | 6 | — | 0230-area.js |
| revLit | 17164 | 1 | — | 0230-area.js |
| revTo3d | 17165 | 25 | — | 0230-area.js |
| revHint | 17192 | 13 | — | 0230-area.js |
| revReady | 17207 | 7 | — | 0230-area.js |
| buildShapes | 17218 | 27 | — | 0230-area.js |
| buildShapes2d | 17245 | 1 | — | 0230-area.js |
| drawShape2d | 17248 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17260 | 23 | — | 0230-area.js |
| areaG | 17283 | 1 | — | 0230-area.js |
| areaTyped | 17287 | 1 | — | 0230-area.js |
| areaPairChanged | 17288 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17360 | 16 | — | 0230-area.js |
| findCrossings | 17380 | 52 | — | 0230-area.js |
| crossingsOver | 17435 | 12 | — | 0230-area.js |
| short | 17448 | 1 | — | 0230-area.js |
| splitRoots | 17450 | 8 | — | 0230-area.js |
| computeArea | 17461 | 12 | — | 0230-area.js |
| areaNotDrawn | 17474 | 10 | — | 0230-area.js |
| areaKey | 17485 | 4 | — | 0230-area.js |
| showAreaMode | 17489 | 7 | — | 0230-area.js |
| setAreaMode | 17496 | 11 | — | 0230-area.js |
| revealArea | 17508 | 9 | — | 0230-area.js |
| computeAreaOnly | 17518 | 95 | — | 0230-area.js |
| seriesY | 17615 | 11 | — | 0230-area.js |
| drawArea | 17626 | 88 | — | 0230-area.js |
| fmtK | 17715 | 5 | — | 0230-area.js |
| revState | 17721 | 4 | — | 0230-area.js |
| revUndoable | 17725 | 12 | — | 0230-area.js |
| revRestore | 17737 | 7 | — | 0230-area.js |
| revOpen | 17745 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17764 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17765 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17767 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17772 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17784 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17787 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17800 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17815 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17864 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17871 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17878 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17889 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17912 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17933 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17947 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17957 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17961 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18016 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18018 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18164 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18191 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18282 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18428 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18460 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18473 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18489 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18490 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18492 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18504 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18517 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18524 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18528 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18539 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18745 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18762 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18928 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18946 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18949 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18973 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18993 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19000 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19025 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19038 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19104 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19217 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19252 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19265 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19295 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19317 | 1 | — | 0260-volume.js |
| shapeTo3d | 19319 | 7 | — | 0260-volume.js |
| buildVolume3d | 19326 | 147 | — | 0260-volume.js |
| volumeAuto | 19475 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19487 | 7 | — | 0260-volume.js |
| drawSphere | 19496 | 26 | — | 0260-volume.js |
| clearVolume | 19523 | 8 | — | 0260-volume.js |
| setVolumeShade | 19533 | 15 | — | 0260-volume.js |
| solidNow | 19556 | 7 | — | 0260-volume.js |
| showSolidValues | 19563 | 17 | — | 0260-volume.js |
| solidRefresh | 19581 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19586 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19593 | 30 | — | 0260-volume.js |
| volumeSetup | 19624 | 10 | — | 0260-volume.js |
| realRegion | 19644 | 10 | — | 0260-volume.js |
| findRealRegion | 19654 | 58 | — | 0260-volume.js |
| signChanges | 19713 | 9 | — | 0260-volume.js |
| polar | 19722 | 1 | — | 0260-volume.js |
| regionExpr | 19725 | 6 | — | 0260-volume.js |
| regionNumeric | 19733 | 10 | — | 0260-volume.js |
| regionDigits | 19744 | 1 | — | 0260-volume.js |
| regionExact | 19750 | 1 | — | 0260-volume.js |
| regionIntegral | 19753 | 8 | — | 0260-volume.js |
| aboutValue | 19762 | 1 | — | 0260-volume.js |
| computeVolume | 19765 | 32 | — | 0260-volume.js |
| encOffer | 19800 | 9 | — | 0260-volume.js |
| computeSurface | 19811 | 71 | — | 0260-volume.js |
| encD | 19905 | 1 | — | 0260-volume.js |
| encGrid | 19907 | 5 | — | 0260-volume.js |
| encParts | 19913 | 22 | — | 0260-volume.js |
| encEdge | 19937 | 14 | — | 0260-volume.js |
| nearSimples | 19952 | 12 | — | 0260-volume.js |
| nearSimple | 19964 | 1 | — | 0260-volume.js |
| shiftSq | 19966 | 1 | — | 0260-volume.js |
| encValues | 19968 | 1 | — | 0260-volume.js |
| encRound | 19970 | 39 | — | 0260-volume.js |
| encRect | 20011 | 33 | — | 0260-volume.js |
| encSum | 20046 | 28 | — | 0260-volume.js |
| encNumeric | 20076 | 6 | — | 0260-volume.js |
| encText | 20083 | 12 | — | 0260-volume.js |
| encExpr | 20097 | 13 | — | 0260-volume.js |
| encIntegral | 20112 | 20 | — | 0260-volume.js |
| encRegion | 20135 | 34 | — | 0260-volume.js |
| computeEnclosed | 20170 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20260 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20261 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20274 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20286 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20307 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20309 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20409 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20482 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20499 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20499 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20501 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20509 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20524 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20532 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20538 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20573 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20583 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20595 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20679 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20685 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20694 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20773 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20775 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20784 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20809 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20840 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20906 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20926 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20939 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20950 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20951 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20957 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21015 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21017 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21018 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21019 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21020 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21057 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21071 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21072 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21078 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21102 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21111 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21146 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21153 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21156 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21163 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21181 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21188 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21216 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21222 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21223 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21413 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21426 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21476 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21484 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21500 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21534 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21552 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21553 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21560 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21566 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21578 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21583 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21598 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21617 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21638 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21688 | 10 | — | 0290-3d-plot-1.js |
| labText | 21699 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21702 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21703 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21714 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21729 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21734 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21753 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21768 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21797 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21799 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21801 | 1 | — | 0290-3d-plot-1.js |
| digits | 21803 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21813 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21817 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21824 | 29 | — | 0290-3d-plot-1.js |
| digText | 21854 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21863 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21865 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21867 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21871 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21883 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21963 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21972 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21988 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21995 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22170 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22197 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22226 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22247 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22259 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22272 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22285 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22343 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22346 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22375 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22453 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22484 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22525 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22570 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22577 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22583 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22592 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22597 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22603 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22604 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22605 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22609 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22610 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22611 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22619 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22671 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22695 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22752 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22782 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22815 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22839 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22846 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22905 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22912 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23123 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23142 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23185 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23188 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23189 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23191 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23195 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23201 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23316 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23365 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23385 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23520 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23533 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23590 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23711 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23876 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23919 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24120 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24141 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24143 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24154 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24173 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24204 | 1 | — | 0310-3d-plot-3.js |
| pp | 24206 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24209 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24216 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24226 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24233 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24271 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24311 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24319 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24326 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24356 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24358 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24365 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24382 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24396 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24471 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24586 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24656 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24685 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24738 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24763 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24822 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24834 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25086 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25090 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25877 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25890 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25911 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25942 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26162 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26163 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26165 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26174 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26175 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26179 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26187 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26188 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26194 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26205 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26206 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26219 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26252 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26266 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26286 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26309 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26333 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26353 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26370 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26375 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26381 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26395 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26396 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26421 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26447 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26461 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26485 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26498 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26525 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27069 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27075 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27079 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27080 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27081 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27087 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27106 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27164 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27168 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27174 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27182 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27195 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27400 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27457 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27460 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27463 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27464 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27465 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27491 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27498 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27510 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27519 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27539 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27562 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27568 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27572 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27591 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27629 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27673 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27707 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27709 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27710 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27716 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27718 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27730 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27743 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27755 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27766 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27785 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27798 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27820 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27827 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27839 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27844 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27889 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27917 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27932 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27980 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28228 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28253 | 14 | — | 0380-user-definitions.js |
| noteNames | 28268 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28287 | 8 | — | 0380-user-definitions.js |
| noArgument | 28296 | 1 | — | 0380-user-definitions.js |
| savedForm | 28298 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28303 | 30 | — | 0380-user-definitions.js |
| renameDef | 28337 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28348 | 5 | — | 0380-user-definitions.js |
| defsNow | 28398 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28404 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28420 | 1 | — | 0380-user-definitions.js |
| openDefs | 28421 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28576 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28584 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28603 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28638 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28649 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28650 | 5 | — | 0400-history-search-selection.js |
| againFor | 28658 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28665 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28672 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28682 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28686 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28734 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28746 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28767 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28779 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28792 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28805 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28806 | 32 | — | 0400-history-search-selection.js |
| selKey | 28843 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28844 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28868 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28893 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28901 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28930 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28937 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28951 | 15 | — | 0400-history-search-selection.js |
| putSum | 28967 | 35 | — | 0400-history-search-selection.js |
| selMore | 29002 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29040 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29045 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29057 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29058 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29074 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29083 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29121 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29135 | 7 | — | 0410-memory-keys.js |
| showMemory | 29142 | 12 | — | 0410-memory-keys.js |
| memOp | 29160 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29180 | 1 | — | 0410-memory-keys.js |
| memRecall | 29189 | 3 | — | 0410-memory-keys.js |
| memAdd | 29194 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29268 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29273 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29288 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29306 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29321 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29338 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29343 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29360 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29370 | 5 | — | 0420-what-is-new.js |
| CARDS | 29377 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29388 | 5 | — | 0420-what-is-new.js |
| closeNews | 29395 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29396 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29440 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29463 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29464 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29467 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29478 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29480 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29508 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29514 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29522 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29527 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29538 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29588 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29590 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29606 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29616 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29626 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29634 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29636 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29657 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29679 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29697 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29706 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29723 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29726 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29732 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29741 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29751 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29762 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29787 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29791 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29798 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29819 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29820 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29834 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29840 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29846 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29861 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29965 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29972 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30000 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30006 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30015 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30022 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30029 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30035 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30040 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30045 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30046 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30047 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30056 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30061 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30072 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30079 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30103 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30106 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30120 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30121 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30130 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30161 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30171 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30176 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30179 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30182 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30186 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30197 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30216 | 257 | — | 0440-everyday-calculations.js |
| showTable | 30475 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30492 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30494 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30502 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30506 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30513 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30522 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30529 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30536 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30559 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30560 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30566 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30570 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30582 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30596 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30660 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 30693 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30694 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 30783 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30800 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30805 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30811 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30849 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30851 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30853 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30856 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30863 | 1 | — | 0440-everyday-calculations.js |
| grown | 30866 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30871 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 30985 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30987 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31027 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31034 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31036 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31037 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31039 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31039 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31041 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31043 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31046 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31050 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31050 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31052 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31053 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31054 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31056 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31058 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31071 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31075 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31076 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31080 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31140 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31148 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31155 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31170 | 64 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31235 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31334 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31408 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31459 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31536 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31580 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31590 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31652 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31659 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31661 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31681 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31682 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31683 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31685 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31688 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31689 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31735 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31750 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31754 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31760 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31766 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31813 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31829 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31831 | 5 | — | 0460-statistics-1.js |
| statNum | 31837 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31852 | 5 | — | 0460-statistics-1.js |
| statVal | 31861 | 4 | — | 0460-statistics-1.js |
| statPlain | 31873 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31884 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31896 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31908 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31921 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31928 | 4 | — | 0460-statistics-1.js |
| statMedian | 31938 | 1 | — | 0460-statistics-1.js |
| statSum | 31942 | 5 | — | 0460-statistics-1.js |
| statDevs | 31949 | 4 | — | 0460-statistics-1.js |
| statOne | 31954 | 17 | — | 0460-statistics-1.js |
| allSame | 31974 | 1 | — | 0460-statistics-1.js |
| statLine | 31977 | 17 | — | 0460-statistics-1.js |
| statR2 | 31997 | 9 | — | 0460-statistics-1.js |
| statModels | 32007 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32132 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32146 | 1 | — | 0460-statistics-1.js |
| notePut | 32147 | 1 | — | 0460-statistics-1.js |
| noteSum | 32148 | 1 | — | 0460-statistics-1.js |
| cellPut | 32151 | 1 | — | 0460-statistics-1.js |
| cellSum | 32152 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32153 | 21 | — | 0460-statistics-1.js |
| slipKey | 32202 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32204 | 155 | — | 0460-statistics-1.js |
| importDecode | 32376 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32394 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32415 | 7 | — | 0460-statistics-1.js |
| importParse | 32423 | 33 | — | 0460-statistics-1.js |
| importFailText | 32456 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32470 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32485 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32561 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32585 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32591 | 2 | — | 0460-statistics-1.js |
| noteWord | 32595 | 1 | — | 0460-statistics-1.js |
| noteUses | 32597 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32611 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33324 | 9 | — | 0470-statistics-2.js |
| DISTS | 33334 | 7 | — | 0470-statistics-2.js |
| distCheck | 33343 | 7 | — | 0470-statistics-2.js |
| distPdf | 33351 | 14 | — | 0470-statistics-2.js |
| distMoments | 33386 | 7 | — | 0470-statistics-2.js |
| distRange | 33393 | 8 | — | 0470-statistics-2.js |
| distExpr | 33407 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33422 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33442 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33485 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33513 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33529 | 8 | — | 0470-statistics-2.js |
| tickNum | 33537 | 1 | — | 0470-statistics-2.js |
| binStep | 33541 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33552 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33554 | 1 | — | 0470-statistics-2.js |
| statsNow | 33560 | 1 | — | 0470-statistics-2.js |
| statsWith | 33567 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33579 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33602 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33616 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34372 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34378 | 5 | — | 0470-statistics-2.js |
| unitKind | 34396 | 1 | — | 0470-statistics-2.js |
| convUnits | 34399 | 1 | — | 0470-statistics-2.js |
| unitShort | 34401 | 1 | — | 0470-statistics-2.js |
| unitName | 34403 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34405 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34406 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34408 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34410 | 4 | — | 0470-statistics-2.js |
| plainText | 34420 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34422 | 6 | — | 0470-statistics-2.js |
| currencySign | 34429 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34436 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34442 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34444 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34447 | 1 | — | 0470-statistics-2.js |
| unitParts | 34449 | 13 | — | 0470-statistics-2.js |
| unitWords | 34463 | 1 | — | 0470-statistics-2.js |
| unitFind | 34465 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34487 | 33 | — | 0470-statistics-2.js |
| openConverter | 34522 | 5 | — | 0470-statistics-2.js |
| convertPane | 34534 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34541 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35005 | 7 | — | 0480-tools-1.js |
| toolTexts | 35017 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35030 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35039 | 4 | — | 0480-tools-1.js |
| toolMoment | 35048 | 1 | — | 0480-tools-1.js |
| toolCopy | 35049 | 1 | — | 0480-tools-1.js |
| toolKeep | 35050 | 1 | — | 0480-tools-1.js |
| toolMemo | 35052 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35053 | 1 | — | 0480-tools-1.js |
| itApi | 35054 | 8 | — | 0480-tools-1.js |
| loadCAD | 35063 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35069 | 4 | — | 0480-tools-1.js |
| cadApi | 35073 | 12 | — | 0480-tools-1.js |
| openCAD | 35085 | 4 | — | 0480-tools-1.js |
| pickCad | 35091 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35116 | 8 | — | 0480-tools-1.js |
| cadArrived | 35124 | 26 | — | 0480-tools-1.js |
| loadAR | 35151 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35154 | 4 | — | 0480-tools-1.js |
| arApi | 35160 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35167 | 3 | — | 0480-tools-1.js |
| loadTech | 35173 | 4 | — | 0480-tools-1.js |
| jsonOf | 35177 | 1 | — | 0480-tools-1.js |
| techApi | 35178 | 23 | — | 0480-tools-1.js |
| openTech | 35201 | 3 | — | 0480-tools-1.js |
| openToolLine | 35205 | 1 | — | 0480-tools-1.js |
| itKindOf | 35210 | 17 | — | 0480-tools-1.js |
| itWork | 35227 | 4 | — | 0480-tools-1.js |
| itPreview | 35232 | 8 | — | 0480-tools-1.js |
| itCommit | 35241 | 13 | — | 0480-tools-1.js |
| updateItBand | 35257 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35273 | 3 | — | 0480-tools-1.js |
| useTool | 35276 | 12 | — | 0480-tools-1.js |
| toolRow | 35288 | 5 | — | 0480-tools-1.js |
| openTools | 35294 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35364 | 2 | — | 0480-tools-1.js |
| PV | 35367 | 23 | — | 0480-tools-1.js |
| PHYS | 35392 | 146 | — | 0480-tools-1.js |
| typedSig | 35540 | 8 | — | 0480-tools-1.js |
| sigRound | 35552 | 17 | — | 0480-tools-1.js |
| unitShow | 35570 | 1 | — | 0480-tools-1.js |
| supNum | 35571 | 1 | — | 0480-tools-1.js |
| unitDim | 35574 | 8 | — | 0480-tools-1.js |
| closedExpr | 35585 | 1 | — | 0480-tools-1.js |
| physValue | 35586 | 16 | — | 0480-tools-1.js |
| physParse | 35603 | 6 | — | 0480-tools-1.js |
| physAsk | 35622 | 1 | — | 0480-tools-1.js |
| physGate | 35624 | 25 | — | 0480-tools-1.js |
| physSolve | 35649 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35701 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35898 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35899 | 1 | — | 0480-tools-1.js |
| prRng | 35902 | 5 | — | 0480-tools-1.js |
| prGcd | 35907 | 1 | — | 0480-tools-1.js |
| prQ | 35908 | 1 | — | 0480-tools-1.js |
| prQtext | 35909 | 1 | — | 0480-tools-1.js |
| prPoly | 35912 | 9 | — | 0480-tools-1.js |
| prMake | 35922 | 75 | — | 0480-tools-1.js |
| prSteps | 35998 | 1 | — | 0480-tools-1.js |
| prAsk | 35999 | 6 | — | 0480-tools-1.js |
| prAnswer | 36006 | 8 | — | 0480-tools-1.js |
| prParts | 36015 | 7 | — | 0480-tools-1.js |
| prJudge | 36023 | 23 | — | 0480-tools-1.js |
| prHint | 36047 | 11 | — | 0480-tools-1.js |
| prRedo | 36058 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36059 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36060 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36064 | 2 | — | 0480-tools-1.js |
| prIsIT | 36066 | 1 | — | 0480-tools-1.js |
| prSub | 36067 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36068 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36069 | 76 | — | 0480-tools-1.js |
| prAskIT | 36145 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36171 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36183 | 18 | — | 0480-tools-1.js |
| prHintIT | 36202 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36230 | 32 | — | 0480-tools-1.js |
| itGoName | 36378 | 6 | — | 0490-tools-2.js |
| itGo | 36384 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36389 | 23 | — | 0490-tools-2.js |
| openITIndex | 36412 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36426 | 13 | — | 0490-tools-2.js |
| prPrint | 36439 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36449 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36559 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36643 | 1 | — | 0490-tools-2.js |
| cardOf | 36652 | 1 | — | 0490-tools-2.js |
| levelName | 36653 | 1 | — | 0490-tools-2.js |
| openLearn | 36654 | 31 | — | 0490-tools-2.js |
| cardGraph | 36686 | 37 | — | 0490-tools-2.js |
| cardExample | 36727 | 18 | — | 0490-tools-2.js |
| cardSection | 36745 | 1 | — | 0490-tools-2.js |
| symLearned | 36762 | 1 | — | 0490-tools-2.js |
| symDictInto | 36763 | 25 | — | 0490-tools-2.js |
| symExample | 36792 | 7 | — | 0490-tools-2.js |
| symSlider | 36800 | 28 | — | 0490-tools-2.js |
| openSymCard | 36829 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36856 | 33 | — | 0490-tools-2.js |
| openCard | 36890 | 35 | — | 0490-tools-2.js |
| autoArgs | 36926 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36927 | 27 | — | 0490-tools-2.js |
| keyWhere | 36958 | 8 | — | 0490-tools-2.js |
| howShown | 36966 | 1 | — | 0490-tools-2.js |
| howGo | 36967 | 1 | — | 0490-tools-2.js |
| howRow | 36968 | 9 | — | 0490-tools-2.js |
| cardForLine | 36978 | 24 | — | 0490-tools-2.js |
| cardKeys | 37003 | 1 | — | 0490-tools-2.js |
| cardHow | 37008 | 7 | — | 0490-tools-2.js |
| lsE | 37016 | 1 | — | 0490-tools-2.js |
| lsS | 37017 | 1 | — | 0490-tools-2.js |
| ownText | 37019 | 1 | — | 0490-tools-2.js |
| lessonFill | 37030 | 10 | — | 0490-tools-2.js |
| prHow | 37042 | 1 | — | 0490-tools-2.js |
| unitSheet | 37045 | 10 | — | 0490-tools-2.js |
| newestLine | 37058 | 1 | — | 0490-tools-2.js |
| openToolId | 37059 | 1 | — | 0490-tools-2.js |
| open3dTry | 37061 | 7 | — | 0490-tools-2.js |
| needLine | 37068 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37069 | 36 | — | 0490-tools-2.js |
| openAppCard | 37105 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37124 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37129 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37137 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37147 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37181 | 8 | — | 0500-lists.js |
| openLists | 37189 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37213 | 2 | — | 0510-result-actions.js |
| copyActs | 37215 | 1 | — | 0510-result-actions.js |
| valueSheet | 37216 | 6 | — | 0510-result-actions.js |
| resultSheet | 37230 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37243 | 7 | — | 0510-result-actions.js |
| keepResult | 37258 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37268 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37449 | 24 | — | 0520-settings.js |
| openSettings | 37473 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37682 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37724 | 1 | — | 0520-settings.js |
| updateChips | 37725 | 12 | — | 0520-settings.js |
| fitBar | 37745 | 6 | — | 0520-settings.js |
| fitEntry | 37770 | 33 | — | 0520-settings.js |
| fieldInSight | 37805 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37815 | 10 | — | 0520-settings.js |
| precisionOther | 37826 | 6 | — | 0520-settings.js |
| cycle | 37832 | 7 | — | 0520-settings.js |
| quickNow | 37843 | 1 | — | 0520-settings.js |
| quickSheet | 37844 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37866 | 6 | — | 0520-settings.js |
| saveSettings | 37877 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37895 | 5 | — | 0530-about.js |
| shareApp | 37901 | 6 | — | 0530-about.js |
| sendFeedback | 37909 | 9 | — | 0530-about.js |
| openAbout | 37918 | 53 | — | 0530-about.js |
| loadLicenses | 37972 | 10 | — | 0530-about.js |
| openLicenses | 37982 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38011 | 1 | — | 0540-pro.js |
| proPrompt | 38017 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38054 | 5 | — | 0540-pro.js |
| openTerms | 38062 | 1 | — | 0540-pro.js |
| cautionLine | 38068 | 4 | — | 0540-pro.js |
| joinSentences | 38073 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38078 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38090 | 1 | — | 0540-pro.js |
| PRO_LINE | 38092 | 24 | — | 0540-pro.js |
| PRO_INFO | 38117 | 32 | — | 0540-pro.js |
| proFeatures | 38153 | 7 | — | 0540-pro.js |
| proIco | 38183 | 6 | — | 0540-pro.js |
| freeFeatures | 38190 | 6 | — | 0540-pro.js |
| openPro | 38196 | 7 | — | 0540-pro.js |
| proStrip | 38207 | 18 | — | 0540-pro.js |
| fillPro | 38225 | 78 | — | 0540-pro.js |
| buyPro | 38303 | 4 | — | 0540-pro.js |
| restorePro | 38307 | 5 | — | 0540-pro.js |
| proChanged | 38313 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38329 | 30 | — | 0550-export.js |
| plainNumber | 38364 | 4 | — | 0550-export.js |
| clearHistImport | 38376 | 4 | histImport | 0550-export.js |
| importHistory | 38380 | 6 | histImport | 0550-export.js |
| csvContext | 38401 | 6 | — | 0550-export.js |
| readContext | 38407 | 13 | — | 0550-export.js |
| mapSnapshot | 38420 | 1 | — | 0550-export.js |
| fitFormOk | 38425 | 1 | — | 0550-export.js |
| histArith | 38426 | 1 | — | 0550-export.js |
| histValueOk | 38427 | 1 | — | 0550-export.js |
| saysExact | 38430 | 1 | — | 0550-export.js |
| keptValueOk | 38431 | 1 | — | 0550-export.js |
| histDec | 38439 | 1 | — | 0550-export.js |
| histValueCell | 38458 | 1 | — | 0550-export.js |
| histSolFits | 38461 | 9 | — | 0550-export.js |
| histValueFits | 38473 | 21 | — | 0550-export.js |
| histToolFromFile | 38498 | 15 | — | 0550-export.js |
| exprForm | 38517 | 1 | — | 0550-export.js |
| histKeyExpr | 38518 | 1 | — | 0550-export.js |
| histFromComma | 38520 | 7 | — | 0550-export.js |
| histFromFile | 38531 | 6 | — | 0550-export.js |
| histExprFromFile | 38540 | 4 | — | 0550-export.js |
| histMinute | 38546 | 1 | — | 0550-export.js |
| histFileSame | 38559 | 23 | — | 0550-export.js |
| histAnswerKey | 38585 | 6 | — | 0550-export.js |
| histSameLine | 38594 | 2 | — | 0550-export.js |
| renumberRead | 38600 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38615 | 6 | — | 0550-export.js |
| parseHistoryFile | 38622 | 102 | — | 0550-export.js |
| histCsvKey | 38750 | 1 | — | 0550-export.js |
| readHistoryFile | 38759 | 85 | histPinned | 0550-export.js |
| historyFileText | 38848 | 1 | — | 0550-export.js |
| exportHistory | 38851 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38875 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38880 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38888 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38898 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38904 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38913 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38931 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38961 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38984 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38996 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39007 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39048 | 7 | — | 0570-back-pause.js |
| resetKeys | 39059 | 5 | — | 0570-back-pause.js |
| resetSheet | 39064 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39089 | 12 | — | 0570-back-pause.js |
| undoReady | 39103 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39107 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39109 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39112 | 7 | — | 0570-back-pause.js |
| resetAll | 39119 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39149 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39158 | 23 | — | 0570-back-pause.js |
| defsOf | 39181 | 1 | — | 0570-back-pause.js |
| namesGone | 39183 | 10 | — | 0570-back-pause.js |
| putBackLater | 39196 | 7 | — | 0570-back-pause.js |
| lostSheet | 39205 | 10 | — | 0570-back-pause.js |
| resetUndo | 39215 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39276 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39285 | 4 | — | 0570-back-pause.js |
| plainObj | 39289 | 1 | — | 0570-back-pause.js |
| keptInner | 39291 | 1 | — | 0570-back-pause.js |
| nameOk | 39293 | 1 | — | 0570-back-pause.js |
| textOk | 39294 | 1 | — | 0570-back-pause.js |
| defVarOk | 39295 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39296 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39299 | 2 | — | 0570-back-pause.js |
| backupValue | 39302 | 57 | — | 0570-back-pause.js |
| backupCheck | 39362 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39411 | 4 | — | 0570-back-pause.js |
| utf8Size | 39436 | 10 | — | 0570-back-pause.js |
| megabytes | 39446 | 1 | — | 0570-back-pause.js |
| groupedInt | 39447 | 1 | — | 0570-back-pause.js |
| backupOver | 39449 | 35 | — | 0570-back-pause.js |
| backupData | 39485 | 24 | — | 0570-back-pause.js |
| backupExport | 39509 | 31 | — | 0570-back-pause.js |
| backupSaved | 39541 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39555 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39573 | 13 | — | 0570-back-pause.js |
| backupArrived | 39587 | 7 | — | 0570-back-pause.js |
| backupSheet | 39595 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39625 | 1 | — | 0570-back-pause.js |
| defineEach | 39627 | 13 | — | 0570-back-pause.js |
| backupApply | 39640 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39691 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39692 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39725 | 3 | — | 0580-boot.js |
| activeSkin | 39728 | 1 | — | 0580-boot.js |
| skinFace | 39730 | 6 | — | 0580-boot.js |
| openSettingAt | 39737 | 8 | — | 0580-boot.js |
| openThemes | 39746 | 5 | — | 0580-boot.js |
| closeSkinTip | 39756 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39757 | 21 | skinTip | 0580-boot.js |
| tellBars | 39781 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39791 | 7 | — | 0580-boot.js |
| addKeyHint | 39799 | 4 | — | 0580-boot.js |
| syncKeyHints | 39803 | 6 | — | 0580-boot.js |
| fitKeyHints | 39811 | 13 | — | 0580-boot.js |
| applyTheme | 39825 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39856 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39881 | 18 | — | 0580-boot.js |
| chooseLanguage | 39902 | 5 | — | 0580-boot.js |
| langAutoLabel | 39908 | 5 | — | 0580-boot.js |
| langAutoNote | 39913 | 1 | — | 0580-boot.js |
| setLanguage | 39914 | 27 | — | 0580-boot.js |
| laterScript | 39970 | 23 | — | 0580-boot.js |
| holdTaps | 39995 | 18 | — | 0580-boot.js |
| readKatex | 40014 | 19 | — | 0580-boot.js |
| wordsMoved | 40037 | 7 | — | 0580-boot.js |
| afterStart | 40044 | 1 | — | 0580-boot.js |
| boot | 40045 | 38 | — | 0580-boot.js |
| startEngine | 40085 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40087 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40134 | 7 | — | 0580-boot.js |
