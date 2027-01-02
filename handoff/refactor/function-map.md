# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,005、ページの関数の一番上の関数 1,841、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25075 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33452 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32447 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26510 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5935 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34377 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24819 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27965 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30193 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15099 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37309 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18525 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27180 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23904 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9930 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21208 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35537 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22897 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21980 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18748 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12469 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23696 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32040 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28406 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19312 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35228 | 146 | tools | 0480-tools-1.js |
| revShells | 18004 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18268 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5233 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15819 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12639 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2867 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1908 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1729 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11671 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1915 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2425 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28587 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9057 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28726 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32319 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1912 | 63 | 2 | keepLine, releaseKept |
| histSel | 1889 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1917 | 8 | 2 | liveCell, liveCellOff |
| page | 2193 | 8 | 2 | setPage, settingsChanged |
| sugData | 13830 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1891 | 5 | 2 | memAdd, memOp |
| backupTip | 39528 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1889 | 4 | 2 | closeNews, showNews |
| fromBand | 1918 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5857 | 4 | 2 | commit, commitWork |
| stopping | 5857 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39593 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1917 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3677 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5857 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13151 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13830 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38209 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38833 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3677 | 13 | 1 | tryEngine |
| ansNos | 1747 | 10 | 1 | setAnsNos |
| PRO | 1287 | 6 | 1 | proChanged |
| dualKeys | 2425 | 6 | 1 | applyDualKeys |
| rpnKeys | 2380 | 5 | 1 | buildKeypad |
| digitsSeen | 29602 | 4 | 1 | digitsMark |
| histQuery | 1889 | 3 | 1 | closeHistSearch |
| histReveal | 1921 | 3 | 1 | revealHistLine |
| histTouching | 1931 | 3 | 1 | histTouchEnd |
| pinch | 2042 | 3 | 1 | bindPinch |
| engineName | 37721 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2539 | 2 | 1 | progBand |
| rpnEl | 2739 | 2 | 1 | rpnPaint |
| previewTimer | 3677 | 2 | 1 | exprChanged |
| busyTimer | 5857 | 2 | 1 | commitWork |
| flashTimer | 6228 | 2 | 1 | flashRecorded |
| iRad | 16234 | 2 | 1 | computeCurveSolid |
| engineError | 37721 | 2 | 1 | tryEngine |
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
| treeProblem | 3774 | 30 | — | 0090-elements-2.js |
| isOpen | 3805 | 1 | — | 0090-elements-2.js |
| updateMathView | 3809 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3842 | 9 | — | 0090-elements-2.js |
| mathMarks | 3854 | 9 | — | 0090-elements-2.js |
| naturalSource | 3869 | 8 | — | 0090-elements-2.js |
| revealAt | 3877 | 10 | — | 0090-elements-2.js |
| revealIn | 3888 | 5 | — | 0090-elements-2.js |
| inputNotes | 3939 | 72 | — | 0090-elements-2.js |
| withNotes | 4013 | 10 | — | 0090-elements-2.js |
| previewFor | 4025 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4050 | 9 | — | 0090-elements-2.js |
| previewRefs | 4062 | 9 | — | 0090-elements-2.js |
| stopPreview | 4073 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4074 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4113 | 17 | — | 0090-elements-2.js |
| resultOf | 4132 | 1 | — | 0090-elements-2.js |
| shownText | 4133 | 6 | — | 0090-elements-2.js |
| displayResult | 4139 | 7 | — | 0090-elements-2.js |
| typedAgain | 4150 | 5 | — | 0090-elements-2.js |
| copyResultText | 4155 | 5 | — | 0090-elements-2.js |
| latexOf | 4163 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4197 | 20 | — | 0090-elements-2.js |
| ungroupText | 4219 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4225 | 4 | — | 0090-elements-2.js |
| resultText | 4229 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4240 | 40 | — | 0090-elements-2.js |
| supText | 4293 | 1 | — | 0090-elements-2.js |
| topApprox | 4295 | 13 | — | 0090-elements-2.js |
| answerWords | 4311 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4319 | 1 | — | 0090-elements-2.js |
| solved | 4320 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4323 | 1 | — | 0090-elements-2.js |
| resultLines | 4333 | 7 | — | 0090-elements-2.js |
| hasUnits | 4341 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4349 | 7 | — | 0090-elements-2.js |
| numberNodes | 4359 | 41 | — | 0090-elements-2.js |
| plainInto | 4401 | 14 | — | 0090-elements-2.js |
| groupText | 4421 | 14 | — | 0090-elements-2.js |
| mathWords | 4439 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4503 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4534 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4571 | 13 | — | 0090-elements-2.js |
| showResult | 4585 | 9 | — | 0090-elements-2.js |
| nearFit | 4594 | 12 | — | 0090-elements-2.js |
| showOnly | 4606 | 20 | — | 0090-elements-2.js |
| showReply | 4626 | 1 | — | 0090-elements-2.js |
| fitLines | 4629 | 37 | — | 0090-elements-2.js |
| isMathWord | 4669 | 1 | — | 0090-elements-2.js |
| mathResult | 4672 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4887 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4888 | 6 | — | 0090-elements-2.js |
| argName | 4974 | 8 | — | 0090-elements-2.js |
| argNames | 4982 | 1 | — | 0090-elements-2.js |
| kindText | 4983 | 7 | — | 0090-elements-2.js |
| lineMessage | 4993 | 1 | — | 0090-elements-2.js |
| localMessage | 4994 | 1 | — | 0090-elements-2.js |
| engineMessage | 4995 | 16 | — | 0090-elements-2.js |
| sayable | 5019 | 1 | — | 0090-elements-2.js |
| POLE | 5020 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5021 | 1 | — | 0090-elements-2.js |
| typedCall | 5023 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5027 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5038 | 1 | — | 0100-giac-1.js |
| casKind | 5042 | 4 | — | 0100-giac-1.js |
| lateReply | 5046 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5048 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5061 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5062 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5072 | 7 | — | 0100-giac-1.js |
| casHint | 5080 | 13 | — | 0100-giac-1.js |
| casLoad | 5096 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5100 | 9 | — | 0100-giac-1.js |
| casFailText | 5111 | 1 | — | 0100-giac-1.js |
| casPlain | 5118 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5119 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5124 | 6 | — | 0100-giac-1.js |
| casChecks | 5133 | 1 | — | 0100-giac-1.js |
| casSame | 5134 | 1 | — | 0100-giac-1.js |
| casClose | 5134 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5135 | 1 | — | 0100-giac-1.js |
| casCheck | 5135 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5142 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5172 | 21 | — | 0100-giac-1.js |
| casAngled | 5198 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5204 | 16 | — | 0100-giac-1.js |
| casSigned | 5223 | 9 | — | 0100-giac-1.js |
| casTry | 5233 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5381 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5404 | 65 | — | 0100-giac-1.js |
| whyNone | 5470 | 6 | — | 0100-giac-1.js |
| topArgs | 5477 | 10 | — | 0100-giac-1.js |
| orderNote | 5489 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5492 | 1 | — | 0100-giac-1.js |
| engineForm | 5493 | 1 | — | 0100-giac-1.js |
| exactAgain | 5504 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5515 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5553 | 15 | — | 0100-giac-1.js |
| quantityName | 5568 | 1 | — | 0100-giac-1.js |
| dimText | 5570 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5582 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5592 | 11 | — | 0100-giac-1.js |
| targetOf | 5604 | 19 | — | 0100-giac-1.js |
| dimSum | 5624 | 1 | — | 0100-giac-1.js |
| powersOf | 5625 | 1 | — | 0100-giac-1.js |
| sourceOf | 5627 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5646 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5647 | 1 | — | 0100-giac-1.js |
| otherKind | 5648 | 1 | — | 0100-giac-1.js |
| nearKind | 5651 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5709 | 25 | — | 0100-giac-1.js |
| showPreview | 5742 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5752 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5753 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5754 | 39 | — | 0100-giac-1.js |
| inchHint | 5796 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5810 | 1 | — | 0100-giac-1.js |
| symbolNote | 5813 | 21 | — | 0100-giac-1.js |
| inNote | 5835 | 4 | — | 0100-giac-1.js |
| inchNote | 5839 | 10 | — | 0100-giac-1.js |
| cutMessage | 5850 | 6 | — | 0100-giac-1.js |
| STARTING | 5857 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5872 | 1 | — | 0100-giac-1.js |
| fieldStep | 5873 | 1 | — | 0100-giac-1.js |
| later | 5874 | 1 | — | 0100-giac-1.js |
| waits | 5875 | 1 | — | 0100-giac-1.js |
| commit | 5896 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5915 | 5 | — | 0100-giac-1.js |
| unanswered | 5922 | 7 | — | 0100-giac-1.js |
| exactCame | 5932 | 3 | — | 0100-giac-1.js |
| commitWork | 5935 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6220 | 1 | — | 0100-giac-1.js |
| keptStale | 6221 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6225 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6229 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6240 | 11 | — | 0100-giac-1.js |
| keepLine | 6251 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6292 | 20 | — | 0100-giac-1.js |
| releaseKept | 6314 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6347 | 1 | — | 0100-giac-1.js |
| keptCut | 6354 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6405 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6430 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6463 | 16 | — | 0100-giac-1.js |
| definitionKept | 6481 | 23 | — | 0100-giac-1.js |
| definitionMade | 6504 | 11 | — | 0100-giac-1.js |
| setInput | 6515 | 13 | — | 0100-giac-1.js |
| hasAns | 6534 | 1 | — | 0110-giac-2.js |
| ansResolved | 6535 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6556 | 7 | — | 0110-giac-2.js |
| announce | 6588 | 7 | — | 0110-giac-2.js |
| formBoxes | 6621 | 1 | — | 0110-giac-2.js |
| cfRow | 6623 | 1 | — | 0110-giac-2.js |
| cfCol | 6624 | 1 | — | 0110-giac-2.js |
| cfOp | 6625 | 1 | — | 0110-giac-2.js |
| cfBig | 6626 | 1 | — | 0110-giac-2.js |
| cfT | 6627 | 1 | — | 0110-giac-2.js |
| cfLbl | 6628 | 1 | — | 0110-giac-2.js |
| textWidth | 6728 | 1 | — | 0110-giac-2.js |
| cfTeX | 6730 | 1 | — | 0110-giac-2.js |
| renderTeX | 6731 | 4 | — | 0110-giac-2.js |
| scanBox | 6739 | 11 | — | 0110-giac-2.js |
| boxText | 6751 | 5 | — | 0110-giac-2.js |
| asUnknown | 6759 | 5 | — | 0110-giac-2.js |
| formUnknown | 6767 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6769 | 9 | — | 0110-giac-2.js |
| formVar | 6779 | 5 | — | 0110-giac-2.js |
| formValue | 6784 | 10 | — | 0110-giac-2.js |
| eqNames | 6795 | 4 | — | 0110-giac-2.js |
| countEq | 6799 | 1 | — | 0110-giac-2.js |
| formProblems | 6801 | 36 | — | 0110-giac-2.js |
| formMissing | 6838 | 9 | — | 0110-giac-2.js |
| openForm | 6848 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6971 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7033 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7057 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7107 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7111 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7146 | 7 | — | 0110-giac-2.js |
| showCellPos | 7153 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7158 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7187 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7197 | 1 | — | 0110-giac-2.js |
| buildEquations | 7198 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7232 | 2 | — | 0110-giac-2.js |
| removeEquation | 7234 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7245 | 6 | — | 0110-giac-2.js |
| eqSide | 7252 | 5 | — | 0110-giac-2.js |
| solveExpr | 7257 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7271 | 4 | — | 0110-giac-2.js |
| closeForm | 7275 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7287 | 4 | — | 0110-giac-2.js |
| focusBox | 7294 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7303 | 11 | — | 0110-giac-2.js |
| formEnter | 7317 | 17 | — | 0110-giac-2.js |
| formChanged | 7334 | 68 | — | 0110-giac-2.js |
| revealResult | 7406 | 14 | — | 0110-giac-2.js |
| formInsert | 7421 | 16 | — | 0110-giac-2.js |
| formCalculate | 7437 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7470 | 8 | — | 0110-giac-2.js |
| formRestore | 7478 | 8 | — | 0110-giac-2.js |
| formRemember | 7487 | 19 | — | 0110-giac-2.js |
| keepDraft | 7509 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7514 | 5 | — | 0110-giac-2.js |
| formStep | 7520 | 14 | — | 0110-giac-2.js |
| formClear | 7534 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7545 | 23 | — | 0110-giac-2.js |
| matrixCells | 7569 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7579 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7592 | 8 | — | 0110-giac-2.js |
| tableIn | 7609 | 18 | — | 0110-giac-2.js |
| splitRow | 7627 | 1 | — | 0110-giac-2.js |
| pasteValue | 7643 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7651 | 10 | — | 0110-giac-2.js |
| pastedValues | 7662 | 7 | — | 0110-giac-2.js |
| pastedCells | 7670 | 8 | — | 0110-giac-2.js |
| pasteText | 7680 | 6 | — | 0110-giac-2.js |
| clipApi | 7689 | 1 | — | 0110-giac-2.js |
| clipShow | 7692 | 4 | — | 0110-giac-2.js |
| clipLook | 7696 | 8 | — | 0110-giac-2.js |
| clipPaste | 7704 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7717 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7786 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7795 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7824 | 27 | — | 0110-giac-2.js |
| parseBlock | 7852 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7866 | 21 | — | 0110-giac-2.js |
| formPaste | 7887 | 28 | — | 0110-giac-2.js |
| splitTop | 7917 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7928 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7971 | 9 | — | 0110-giac-2.js |
| hasX | 7986 | 1 | — | 0110-giac-2.js |
| r6 | 7987 | 1 | — | 0110-giac-2.js |
| eqVars | 7988 | 4 | — | 0110-giac-2.js |
| formGraphable | 7992 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8012 | 12 | — | 0110-giac-2.js |
| around | 8024 | 1 | — | 0110-giac-2.js |
| pairText | 8026 | 1 | — | 0110-giac-2.js |
| formGraph | 8027 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8111 | 11 | — | 0120-giac-3.js |
| plotSystem | 8123 | 15 | — | 0120-giac-3.js |
| matrixRows | 8149 | 15 | — | 0120-giac-3.js |
| graphRoute | 8164 | 39 | — | 0120-giac-3.js |
| graphOf | 8203 | 23 | — | 0120-giac-3.js |
| graphLabel | 8227 | 2 | — | 0120-giac-3.js |
| plottable | 8234 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8246 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8263 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8270 | 1 | — | 0120-giac-3.js |
| beforeClose | 8272 | 4 | — | 0120-giac-3.js |
| selectBox | 8278 | 17 | — | 0120-giac-3.js |
| firstPart | 8297 | 1 | — | 0120-giac-3.js |
| referenceParts | 8311 | 1 | — | 0120-giac-3.js |
| referenceText | 8312 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8313 | 1 | — | 0120-giac-3.js |
| lineRefs | 8315 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8316 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8343 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8365 | 1 | — | 0120-giac-3.js |
| asValue | 8368 | 1 | — | 0120-giac-3.js |
| refsPut | 8370 | 23 | — | 0120-giac-3.js |
| putAns | 8399 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8410 | 1 | — | 0120-giac-3.js |
| isOwnName | 8421 | 1 | — | 0120-giac-3.js |
| ansApart | 8422 | 1 | — | 0120-giac-3.js |
| ansFixed | 8423 | 12 | — | 0120-giac-3.js |
| ansNot | 8435 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8449 | 1 | — | 0120-giac-3.js |
| hasConstant | 8482 | 4 | — | 0120-giac-3.js |
| rowValue | 8487 | 9 | — | 0120-giac-3.js |
| wrapValue | 8501 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8504 | 7 | — | 0120-giac-3.js |
| roundHowText | 8512 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8518 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8524 | 1 | — | 0120-giac-3.js |
| sureZeros | 8529 | 6 | — | 0120-giac-3.js |
| endsOf | 8536 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8540 | 1 | — | 0120-giac-3.js |
| farFrom | 8542 | 8 | — | 0120-giac-3.js |
| halfUlp | 8551 | 1 | — | 0120-giac-3.js |
| keptValue | 8559 | 11 | — | 0120-giac-3.js |
| applyUnc | 8572 | 1 | — | 0120-giac-3.js |
| settlePM | 8577 | 1 | — | 0120-giac-3.js |
| settleUnc | 8582 | 24 | — | 0120-giac-3.js |
| pmRight | 8623 | 1 | — | 0120-giac-3.js |
| lossKind | 8624 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8639 | 1 | — | 0120-giac-3.js |
| lossFound | 8643 | 18 | — | 0120-giac-3.js |
| settleLoss | 8663 | 35 | — | 0120-giac-3.js |
| lossPreview | 8700 | 6 | — | 0120-giac-3.js |
| decParts | 8708 | 1 | — | 0120-giac-3.js |
| sigDigits | 8710 | 1 | — | 0120-giac-3.js |
| roundSig | 8712 | 1 | — | 0120-giac-3.js |
| decAgree | 8714 | 1 | — | 0120-giac-3.js |
| curPrecision | 8716 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8720 | 1 | — | 0120-giac-3.js |
| ansBack | 8736 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8753 | 1 | — | 0120-giac-3.js |
| bigGet | 8759 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8762 | 1 | — | 0120-giac-3.js |
| bigTried | 8763 | 1 | — | 0120-giac-3.js |
| hpGet | 8764 | 1 | — | 0120-giac-3.js |
| selUnc | 8768 | 5 | — | 0120-giac-3.js |
| lineUsable | 8774 | 1 | — | 0120-giac-3.js |
| refApprox | 8776 | 7 | — | 0120-giac-3.js |
| refineRefs | 8787 | 36 | — | 0120-giac-3.js |
| askExact | 8833 | 8 | — | 0120-giac-3.js |
| askValue | 8841 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8857 | 23 | — | 0120-giac-3.js |
| knowSure | 8882 | 26 | — | 0120-giac-3.js |
| sureRefs | 8909 | 6 | — | 0120-giac-3.js |
| lineAgain | 8920 | 1 | — | 0120-giac-3.js |
| ungrouped | 8921 | 1 | — | 0120-giac-3.js |
| bigExact | 8922 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8963 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8975 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8981 | 4 | — | 0120-giac-3.js |
| insertResult | 8986 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9024 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9033 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9035 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9041 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9042 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9050 | 1 | — | 0120-giac-3.js |
| renderHistory | 9058 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9097 | 6 | — | 0120-giac-3.js |
| drawOlder | 9103 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9120 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9124 | 12 | — | 0120-giac-3.js |
| seenExpr | 9137 | 1 | — | 0120-giac-3.js |
| historyItem | 9139 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9204 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9230 | 16 | — | 0120-giac-3.js |
| oneItems | 9253 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9254 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9255 | 11 | — | 0120-giac-3.js |
| oneLines | 9266 | 19 | — | 0120-giac-3.js |
| edgeFade | 9287 | 6 | — | 0120-giac-3.js |
| fadeSel | 9297 | 1 | — | 0120-giac-3.js |
| fadesIn | 9298 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9311 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9324 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9358 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9380 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9381 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9389 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9424 | 1 | — | 0120-giac-3.js |
| historyMenu | 9425 | 93 | — | 0120-giac-3.js |
| functionOfX | 9520 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9529 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9544 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9603 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9613 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9625 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9640 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9645 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9658 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9660 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9673 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9676 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9697 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9703 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9704 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9711 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9741 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9742 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9746 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9764 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9882 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9930 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10119 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10182 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10217 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10238 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11352 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11366 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11369 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11375 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11376 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11393 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11397 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11398 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11410 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11420 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11482 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11522 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11655 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11692 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11699 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11700 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11712 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11713 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11714 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11715 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11721 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11750 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11762 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11772 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11788 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11842 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11883 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11892 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11901 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11910 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11920 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11936 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11944 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11950 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11966 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11970 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11982 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11983 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11985 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11988 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11994 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12010 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12011 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12013 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12020 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12041 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12052 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12063 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12086 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12096 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12106 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12113 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12121 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12122 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12171 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12175 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12187 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12241 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12253 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12271 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12272 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12273 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12273 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12273 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12277 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12288 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12289 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12295 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12312 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12319 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12330 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12338 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12366 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12368 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12382 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12397 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12430 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12444 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12451 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12452 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12464 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12469 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12631 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12642 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12660 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12669 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12690 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12696 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12717 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12723 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12733 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12748 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12781 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12786 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12825 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12853 | 4 | — | 0150-a-line-of-the.js |
| layers | 12857 | 17 | — | 0150-a-line-of-the.js |
| panel | 12876 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12921 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12996 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13027 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13044 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13095 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13125 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13152 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13157 | 14 | — | 0160-examples.js |
| runStarter | 13171 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13181 | 1 | — | 0160-examples.js |
| useExample | 13323 | 4 | — | 0160-examples.js |
| openExamples | 13327 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13363 | 8 | — | 0170-catalogs.js |
| readCatalog | 13378 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13444 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13452 | 7 | — | 0170-catalogs.js |
| catName | 13500 | 1 | — | 0170-catalogs.js |
| openCatalog | 13670 | 67 | — | 0170-catalogs.js |
| localName | 13742 | 8 | — | 0170-catalogs.js |
| catalogRow | 13750 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13790 | 6 | — | 0170-catalogs.js |
| argSep | 13798 | 1 | — | 0170-catalogs.js |
| syntaxText | 13799 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13810 | 4 | — | 0170-catalogs.js |
| useItem | 13814 | 5 | — | 0170-catalogs.js |
| unitText | 13857 | 5 | — | 0170-catalogs.js |
| loadSugData | 13862 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13869 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13897 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13913 | 15 | — | 0170-catalogs.js |
| unitsIn | 13930 | 14 | — | 0170-catalogs.js |
| unitNote | 13944 | 1 | — | 0170-catalogs.js |
| conversionChips | 13984 | 13 | — | 0170-catalogs.js |
| nameChips | 13999 | 40 | — | 0170-catalogs.js |
| ownChips | 14040 | 7 | — | 0170-catalogs.js |
| unitCategory | 14048 | 4 | — | 0170-catalogs.js |
| showSuggest | 14052 | 11 | — | 0170-catalogs.js |
| applySuggest | 14064 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14090 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14132 | 62 | — | 0170-catalogs.js |
| argContext | 14200 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14218 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14255 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14289 | 1 | — | 0180-plot.js |
| topParts | 14291 | 12 | — | 0180-plot.js |
| topEquals | 14304 | 9 | — | 0180-plot.js |
| polarText | 14314 | 1 | — | 0180-plot.js |
| lineItems | 14316 | 28 | — | 0180-plot.js |
| equal2dKey | 14348 | 1 | — | 0180-plot.js |
| equal2dFor | 14349 | 9 | — | 0180-plot.js |
| plotItems | 14358 | 7 | — | 0180-plot.js |
| itemDefines | 14368 | 1 | — | 0180-plot.js |
| boxKind | 14383 | 1 | — | 0180-plot.js |
| tRange | 14385 | 1 | — | 0180-plot.js |
| sampleCurve | 14387 | 28 | — | 0180-plot.js |
| marchCells | 14417 | 48 | — | 0180-plot.js |
| gridAxis | 14465 | 1 | — | 0180-plot.js |
| computeImplicit | 14467 | 50 | — | 0180-plot.js |
| implicitWindow | 14518 | 8 | — | 0180-plot.js |
| shownExpr | 14529 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14541 | 1 | — | 0190-sliders.js |
| fkLetters | 14544 | 4 | — | 0190-sliders.js |
| sliderLetters | 14548 | 10 | — | 0190-sliders.js |
| withSliders | 14559 | 4 | — | 0190-sliders.js |
| sliderOf | 14566 | 9 | — | 0190-sliders.js |
| sliderSet | 14575 | 5 | — | 0190-sliders.js |
| sliderValues | 14580 | 5 | — | 0190-sliders.js |
| sliderShown | 14585 | 1 | — | 0190-sliders.js |
| sliderBox | 14588 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14716 | 22 | — | 0190-sliders.js |
| sliderGif | 14740 | 39 | — | 0190-sliders.js |
| frameWithBand | 14780 | 12 | — | 0190-sliders.js |
| closedCurve | 14794 | 6 | — | 0190-sliders.js |
| selfCrossings | 14806 | 35 | — | 0190-sliders.js |
| crossesItself | 14841 | 40 | — | 0190-sliders.js |
| polarCover | 14890 | 42 | — | 0190-sliders.js |
| overlapShare | 14932 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14972 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15003 | 1 | — | 0190-sliders.js |
| curveValue | 15004 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15025 | 23 | — | 0190-sliders.js |
| computeCurves | 15048 | 12 | — | 0190-sliders.js |
| curvesBox | 15061 | 8 | — | 0190-sliders.js |
| drawCurves | 15069 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15089 | 10 | — | 0190-sliders.js |
| openPlot | 15099 | 213 | — | 0190-sliders.js |
| openPlotWith | 15320 | 30 | — | 0190-sliders.js |
| askEngine | 15355 | 4 | — | 0190-sliders.js |
| askNumber | 15364 | 4 | — | 0190-sliders.js |
| askText | 15370 | 1 | — | 0190-sliders.js |
| withoutC | 15374 | 8 | — | 0190-sliders.js |
| applyPending | 15383 | 45 | — | 0190-sliders.js |
| compute | 15442 | 100 | — | 0190-sliders.js |
| autoView | 15542 | 50 | — | 0190-sliders.js |
| ctlRoom | 15593 | 4 | — | 0190-sliders.js |
| withoutRoom | 15598 | 5 | — | 0190-sliders.js |
| gifRoom | 15604 | 5 | — | 0190-sliders.js |
| niceStep | 15609 | 6 | — | 0190-sliders.js |
| fmt | 15616 | 7 | — | 0190-sliders.js |
| gridValues | 15625 | 8 | — | 0190-sliders.js |
| viewOk | 15634 | 4 | — | 0190-sliders.js |
| draw | 15638 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15749 | 27 | — | 0190-sliders.js |
| shortValue | 15778 | 10 | — | 0190-sliders.js |
| zoom | 15788 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15819 | 134 | — | 0190-sliders.js |
| showPoint | 15953 | 22 | — | 0190-sliders.js |
| setItems | 15976 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16008 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16056 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16057 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16062 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16081 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16085 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16086 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16101 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16130 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16144 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16169 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16232 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16237 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16240 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16244 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16256 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16270 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16276 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16285 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16311 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16329 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16353 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16365 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16374 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16377 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16379 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16387 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16407 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16430 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16438 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16440 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16454 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16480 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16482 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16488 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16510 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16512 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16532 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16555 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16561 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16569 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16591 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16622 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16628 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16638 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16670 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16690 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16692 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16702 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16720 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16728 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16737 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16767 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16779 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16792 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16794 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16799 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16805 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16806 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16808 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16809 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16816 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16826 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16834 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16886 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16907 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16912 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16920 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16935 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16967 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17036 | 65 | — | 0230-area.js |
| syncAreaBox | 17102 | 8 | — | 0230-area.js |
| setAreaOpen | 17112 | 11 | — | 0230-area.js |
| revToggled | 17125 | 11 | — | 0230-area.js |
| revFailed | 17144 | 6 | — | 0230-area.js |
| revLit | 17150 | 1 | — | 0230-area.js |
| revTo3d | 17151 | 25 | — | 0230-area.js |
| revHint | 17178 | 13 | — | 0230-area.js |
| revReady | 17193 | 7 | — | 0230-area.js |
| buildShapes | 17204 | 27 | — | 0230-area.js |
| buildShapes2d | 17231 | 1 | — | 0230-area.js |
| drawShape2d | 17234 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17246 | 23 | — | 0230-area.js |
| areaG | 17269 | 1 | — | 0230-area.js |
| areaTyped | 17273 | 1 | — | 0230-area.js |
| areaPairChanged | 17274 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17346 | 16 | — | 0230-area.js |
| findCrossings | 17366 | 52 | — | 0230-area.js |
| crossingsOver | 17421 | 12 | — | 0230-area.js |
| short | 17434 | 1 | — | 0230-area.js |
| splitRoots | 17436 | 8 | — | 0230-area.js |
| computeArea | 17447 | 12 | — | 0230-area.js |
| areaNotDrawn | 17460 | 10 | — | 0230-area.js |
| areaKey | 17471 | 4 | — | 0230-area.js |
| showAreaMode | 17475 | 7 | — | 0230-area.js |
| setAreaMode | 17482 | 11 | — | 0230-area.js |
| revealArea | 17494 | 9 | — | 0230-area.js |
| computeAreaOnly | 17504 | 95 | — | 0230-area.js |
| seriesY | 17601 | 11 | — | 0230-area.js |
| drawArea | 17612 | 88 | — | 0230-area.js |
| fmtK | 17701 | 5 | — | 0230-area.js |
| revState | 17707 | 4 | — | 0230-area.js |
| revUndoable | 17711 | 12 | — | 0230-area.js |
| revRestore | 17723 | 7 | — | 0230-area.js |
| revOpen | 17731 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17750 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17751 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17753 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17758 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17770 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17773 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17786 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17801 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17850 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17857 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17864 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17875 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17898 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17919 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17933 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17943 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17947 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18002 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18004 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18150 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18177 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18268 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18414 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18446 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18459 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18475 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18476 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18478 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18490 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18503 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18510 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18514 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18525 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18731 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18748 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18914 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18932 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18935 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18959 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18979 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18986 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19011 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19024 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19090 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19203 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19238 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19251 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19281 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19303 | 1 | — | 0260-volume.js |
| shapeTo3d | 19305 | 7 | — | 0260-volume.js |
| buildVolume3d | 19312 | 146 | — | 0260-volume.js |
| volumeAuto | 19460 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19472 | 7 | — | 0260-volume.js |
| drawSphere | 19481 | 26 | — | 0260-volume.js |
| clearVolume | 19508 | 8 | — | 0260-volume.js |
| setVolumeShade | 19518 | 15 | — | 0260-volume.js |
| solidNow | 19541 | 7 | — | 0260-volume.js |
| showSolidValues | 19548 | 17 | — | 0260-volume.js |
| solidRefresh | 19566 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19571 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19578 | 30 | — | 0260-volume.js |
| volumeSetup | 19609 | 10 | — | 0260-volume.js |
| realRegion | 19629 | 10 | — | 0260-volume.js |
| findRealRegion | 19639 | 58 | — | 0260-volume.js |
| signChanges | 19698 | 9 | — | 0260-volume.js |
| polar | 19707 | 1 | — | 0260-volume.js |
| regionExpr | 19710 | 6 | — | 0260-volume.js |
| regionNumeric | 19718 | 10 | — | 0260-volume.js |
| regionDigits | 19729 | 1 | — | 0260-volume.js |
| regionExact | 19735 | 1 | — | 0260-volume.js |
| regionIntegral | 19738 | 8 | — | 0260-volume.js |
| aboutValue | 19747 | 1 | — | 0260-volume.js |
| computeVolume | 19750 | 32 | — | 0260-volume.js |
| encOffer | 19785 | 9 | — | 0260-volume.js |
| computeSurface | 19796 | 71 | — | 0260-volume.js |
| encD | 19890 | 1 | — | 0260-volume.js |
| encGrid | 19892 | 5 | — | 0260-volume.js |
| encParts | 19898 | 22 | — | 0260-volume.js |
| encEdge | 19922 | 14 | — | 0260-volume.js |
| nearSimples | 19937 | 12 | — | 0260-volume.js |
| nearSimple | 19949 | 1 | — | 0260-volume.js |
| shiftSq | 19951 | 1 | — | 0260-volume.js |
| encValues | 19953 | 1 | — | 0260-volume.js |
| encRound | 19955 | 39 | — | 0260-volume.js |
| encRect | 19996 | 33 | — | 0260-volume.js |
| encSum | 20031 | 28 | — | 0260-volume.js |
| encNumeric | 20061 | 6 | — | 0260-volume.js |
| encText | 20068 | 12 | — | 0260-volume.js |
| encExpr | 20082 | 13 | — | 0260-volume.js |
| encIntegral | 20097 | 20 | — | 0260-volume.js |
| encRegion | 20120 | 34 | — | 0260-volume.js |
| computeEnclosed | 20155 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20245 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20246 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20259 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20271 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20292 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20294 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20394 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20467 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20484 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20484 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20486 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20494 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20509 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20517 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20523 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20558 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20568 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20580 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20664 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20670 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20679 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20758 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20760 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20769 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20794 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20825 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20891 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20911 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20924 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20935 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20936 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20942 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21001 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21001 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21002 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21003 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21004 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21005 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21042 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21056 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21057 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21063 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21087 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21096 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21131 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21138 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21141 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21148 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21166 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21173 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21201 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21207 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21208 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21398 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21411 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21461 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21469 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21485 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21519 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21537 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21538 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21545 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21551 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21563 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21568 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21583 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21602 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21623 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21673 | 10 | — | 0290-3d-plot-1.js |
| labText | 21684 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21687 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21688 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21699 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21714 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21719 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21738 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21753 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21782 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21784 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21786 | 1 | — | 0290-3d-plot-1.js |
| digits | 21788 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21798 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21802 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21809 | 29 | — | 0290-3d-plot-1.js |
| digText | 21839 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21848 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21850 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21852 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21856 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21868 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21948 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21957 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21973 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21980 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22155 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22182 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22211 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22232 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22244 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22257 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22270 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22328 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22331 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22360 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22438 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22469 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22510 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22555 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22562 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22568 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22577 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22582 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22588 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22589 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22590 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22594 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22595 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22596 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22604 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22656 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22680 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22737 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22767 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22800 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22824 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22831 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22890 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22897 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23108 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23127 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23170 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23173 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23174 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23176 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23180 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23186 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23301 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23350 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23370 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23505 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23518 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23575 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23696 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23861 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23904 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24105 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24126 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24128 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24139 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24158 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24189 | 1 | — | 0310-3d-plot-3.js |
| pp | 24191 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24194 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24201 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24211 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24218 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24256 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24296 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24304 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24311 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24341 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24343 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24350 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24367 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24381 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24456 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24571 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24641 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24670 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24723 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24748 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24807 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24819 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25071 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25075 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25862 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25875 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25896 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25927 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26147 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26148 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26150 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26159 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26160 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26164 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26172 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26173 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26179 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26190 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26191 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26204 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26237 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26251 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26271 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26294 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26318 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26338 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26355 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26360 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26366 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26380 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26381 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26406 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26432 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26446 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26470 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26483 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26510 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27054 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27060 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27064 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27065 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27066 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27072 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27091 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27149 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27153 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27159 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27167 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27180 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27385 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27442 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27445 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27448 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27449 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27450 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27476 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27483 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27495 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27504 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27524 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27547 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27553 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27557 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27576 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27614 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27658 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27692 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27694 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27695 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27701 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27703 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27715 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27728 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27740 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27751 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27770 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27783 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27805 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27812 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27824 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27829 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27874 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27902 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27917 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27965 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28213 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28238 | 14 | — | 0380-user-definitions.js |
| noteNames | 28253 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28272 | 8 | — | 0380-user-definitions.js |
| noArgument | 28281 | 1 | — | 0380-user-definitions.js |
| savedForm | 28283 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28288 | 30 | — | 0380-user-definitions.js |
| renameDef | 28322 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28333 | 5 | — | 0380-user-definitions.js |
| defsNow | 28383 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28389 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28405 | 1 | — | 0380-user-definitions.js |
| openDefs | 28406 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28561 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28569 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28588 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28623 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28634 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28635 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28647 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28654 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28663 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28667 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28715 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28727 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28748 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28760 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28773 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28786 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28787 | 31 | — | 0400-history-search-selection.js |
| selKey | 28823 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28824 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28848 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28873 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28881 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28910 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28917 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28931 | 15 | — | 0400-history-search-selection.js |
| putSum | 28947 | 35 | — | 0400-history-search-selection.js |
| selMore | 28982 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29020 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29025 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29037 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29038 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29054 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29063 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29100 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29114 | 7 | — | 0410-memory-keys.js |
| showMemory | 29121 | 12 | — | 0410-memory-keys.js |
| memOp | 29139 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29159 | 1 | — | 0410-memory-keys.js |
| memRecall | 29168 | 3 | — | 0410-memory-keys.js |
| memAdd | 29173 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29247 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29252 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29267 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29285 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29300 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29317 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29322 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29339 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29349 | 5 | — | 0420-what-is-new.js |
| CARDS | 29356 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29367 | 5 | — | 0420-what-is-new.js |
| closeNews | 29374 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29375 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29419 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29442 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29443 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29446 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29457 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29459 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29487 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29493 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29501 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29506 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29515 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29565 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29567 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29583 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29593 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29603 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29611 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29613 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29634 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29656 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29674 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29683 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29700 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29703 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29709 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29718 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29728 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29739 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29764 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29768 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29775 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29796 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29797 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29811 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29817 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29823 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29838 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29942 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29949 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29977 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29983 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29992 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29999 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30006 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30012 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30017 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30022 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30023 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30024 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30033 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30038 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30049 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30056 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30080 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30083 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30097 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30098 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30107 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30138 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30148 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30153 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30156 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30159 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30163 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30174 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30193 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30434 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30451 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30453 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30461 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30465 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30472 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30481 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30488 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30495 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30518 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30519 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30523 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30535 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30549 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30611 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30644 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30731 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30748 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30753 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30759 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30797 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30799 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30801 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30804 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30811 | 1 | — | 0440-everyday-calculations.js |
| grown | 30814 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30816 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30896 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30898 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30938 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30945 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30947 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30948 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30950 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30950 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30952 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30954 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30957 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30963 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30964 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30965 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30967 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30969 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30982 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30986 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30987 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30991 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31050 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31062 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31072 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31170 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31244 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31295 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31372 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31416 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31426 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31488 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31495 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31497 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31517 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31518 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31519 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31521 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31524 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31525 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31571 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31586 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31590 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31596 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31602 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31649 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31665 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31667 | 5 | — | 0460-statistics-1.js |
| statNum | 31673 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31688 | 5 | — | 0460-statistics-1.js |
| statVal | 31697 | 4 | — | 0460-statistics-1.js |
| statPlain | 31709 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31720 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31732 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31744 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31757 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31764 | 4 | — | 0460-statistics-1.js |
| statMedian | 31774 | 1 | — | 0460-statistics-1.js |
| statSum | 31778 | 5 | — | 0460-statistics-1.js |
| statDevs | 31785 | 4 | — | 0460-statistics-1.js |
| statOne | 31790 | 17 | — | 0460-statistics-1.js |
| allSame | 31810 | 1 | — | 0460-statistics-1.js |
| statLine | 31813 | 17 | — | 0460-statistics-1.js |
| statR2 | 31833 | 9 | — | 0460-statistics-1.js |
| statModels | 31843 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31968 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31982 | 1 | — | 0460-statistics-1.js |
| notePut | 31983 | 1 | — | 0460-statistics-1.js |
| noteSum | 31984 | 1 | — | 0460-statistics-1.js |
| cellPut | 31987 | 1 | — | 0460-statistics-1.js |
| cellSum | 31988 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31989 | 21 | — | 0460-statistics-1.js |
| slipKey | 32038 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32040 | 155 | — | 0460-statistics-1.js |
| importDecode | 32212 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32230 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32251 | 7 | — | 0460-statistics-1.js |
| importParse | 32259 | 33 | — | 0460-statistics-1.js |
| importFailText | 32292 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32306 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32321 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32397 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32421 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32427 | 2 | — | 0460-statistics-1.js |
| noteWord | 32431 | 1 | — | 0460-statistics-1.js |
| noteUses | 32433 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32447 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33160 | 9 | — | 0470-statistics-2.js |
| DISTS | 33170 | 7 | — | 0470-statistics-2.js |
| distCheck | 33179 | 7 | — | 0470-statistics-2.js |
| distPdf | 33187 | 14 | — | 0470-statistics-2.js |
| distMoments | 33222 | 7 | — | 0470-statistics-2.js |
| distRange | 33229 | 8 | — | 0470-statistics-2.js |
| distExpr | 33243 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33258 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33278 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33321 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33349 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33365 | 8 | — | 0470-statistics-2.js |
| tickNum | 33373 | 1 | — | 0470-statistics-2.js |
| binStep | 33377 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33388 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33390 | 1 | — | 0470-statistics-2.js |
| statsNow | 33396 | 1 | — | 0470-statistics-2.js |
| statsWith | 33403 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33415 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33438 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33452 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34208 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34214 | 5 | — | 0470-statistics-2.js |
| unitKind | 34232 | 1 | — | 0470-statistics-2.js |
| convUnits | 34235 | 1 | — | 0470-statistics-2.js |
| unitShort | 34237 | 1 | — | 0470-statistics-2.js |
| unitName | 34239 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34241 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34242 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34244 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34246 | 4 | — | 0470-statistics-2.js |
| plainText | 34256 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34258 | 6 | — | 0470-statistics-2.js |
| currencySign | 34265 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34272 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34278 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34280 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34283 | 1 | — | 0470-statistics-2.js |
| unitParts | 34285 | 13 | — | 0470-statistics-2.js |
| unitWords | 34299 | 1 | — | 0470-statistics-2.js |
| unitFind | 34301 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34323 | 33 | — | 0470-statistics-2.js |
| openConverter | 34358 | 5 | — | 0470-statistics-2.js |
| convertPane | 34370 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34377 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34841 | 7 | — | 0480-tools-1.js |
| toolTexts | 34853 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34866 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34875 | 4 | — | 0480-tools-1.js |
| toolMoment | 34884 | 1 | — | 0480-tools-1.js |
| toolCopy | 34885 | 1 | — | 0480-tools-1.js |
| toolKeep | 34886 | 1 | — | 0480-tools-1.js |
| toolMemo | 34888 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34889 | 1 | — | 0480-tools-1.js |
| itApi | 34890 | 8 | — | 0480-tools-1.js |
| loadCAD | 34899 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34905 | 4 | — | 0480-tools-1.js |
| cadApi | 34909 | 12 | — | 0480-tools-1.js |
| openCAD | 34921 | 4 | — | 0480-tools-1.js |
| pickCad | 34927 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34952 | 8 | — | 0480-tools-1.js |
| cadArrived | 34960 | 26 | — | 0480-tools-1.js |
| loadAR | 34987 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34990 | 4 | — | 0480-tools-1.js |
| arApi | 34996 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35003 | 3 | — | 0480-tools-1.js |
| loadTech | 35009 | 4 | — | 0480-tools-1.js |
| jsonOf | 35013 | 1 | — | 0480-tools-1.js |
| techApi | 35014 | 23 | — | 0480-tools-1.js |
| openTech | 35037 | 3 | — | 0480-tools-1.js |
| openToolLine | 35041 | 1 | — | 0480-tools-1.js |
| itKindOf | 35046 | 17 | — | 0480-tools-1.js |
| itWork | 35063 | 4 | — | 0480-tools-1.js |
| itPreview | 35068 | 8 | — | 0480-tools-1.js |
| itCommit | 35077 | 13 | — | 0480-tools-1.js |
| updateItBand | 35093 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35109 | 3 | — | 0480-tools-1.js |
| useTool | 35112 | 12 | — | 0480-tools-1.js |
| toolRow | 35124 | 5 | — | 0480-tools-1.js |
| openTools | 35130 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35200 | 2 | — | 0480-tools-1.js |
| PV | 35203 | 23 | — | 0480-tools-1.js |
| PHYS | 35228 | 146 | — | 0480-tools-1.js |
| typedSig | 35376 | 8 | — | 0480-tools-1.js |
| sigRound | 35388 | 17 | — | 0480-tools-1.js |
| unitShow | 35406 | 1 | — | 0480-tools-1.js |
| supNum | 35407 | 1 | — | 0480-tools-1.js |
| unitDim | 35410 | 8 | — | 0480-tools-1.js |
| closedExpr | 35421 | 1 | — | 0480-tools-1.js |
| physValue | 35422 | 16 | — | 0480-tools-1.js |
| physParse | 35439 | 6 | — | 0480-tools-1.js |
| physAsk | 35458 | 1 | — | 0480-tools-1.js |
| physGate | 35460 | 25 | — | 0480-tools-1.js |
| physSolve | 35485 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35537 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35734 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35735 | 1 | — | 0480-tools-1.js |
| prRng | 35738 | 5 | — | 0480-tools-1.js |
| prGcd | 35743 | 1 | — | 0480-tools-1.js |
| prQ | 35744 | 1 | — | 0480-tools-1.js |
| prQtext | 35745 | 1 | — | 0480-tools-1.js |
| prPoly | 35748 | 9 | — | 0480-tools-1.js |
| prMake | 35758 | 75 | — | 0480-tools-1.js |
| prSteps | 35834 | 1 | — | 0480-tools-1.js |
| prAsk | 35835 | 6 | — | 0480-tools-1.js |
| prAnswer | 35842 | 8 | — | 0480-tools-1.js |
| prParts | 35851 | 7 | — | 0480-tools-1.js |
| prJudge | 35859 | 23 | — | 0480-tools-1.js |
| prHint | 35883 | 11 | — | 0480-tools-1.js |
| prRedo | 35894 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35895 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35896 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35900 | 2 | — | 0480-tools-1.js |
| prIsIT | 35902 | 1 | — | 0480-tools-1.js |
| prSub | 35903 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35904 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35905 | 76 | — | 0480-tools-1.js |
| prAskIT | 35981 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36007 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36019 | 18 | — | 0480-tools-1.js |
| prHintIT | 36038 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36066 | 32 | — | 0480-tools-1.js |
| itGoName | 36214 | 6 | — | 0490-tools-2.js |
| itGo | 36220 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36225 | 23 | — | 0490-tools-2.js |
| openITIndex | 36248 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36262 | 13 | — | 0490-tools-2.js |
| prPrint | 36275 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36285 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36395 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36479 | 1 | — | 0490-tools-2.js |
| cardOf | 36488 | 1 | — | 0490-tools-2.js |
| levelName | 36489 | 1 | — | 0490-tools-2.js |
| openLearn | 36490 | 31 | — | 0490-tools-2.js |
| cardGraph | 36522 | 37 | — | 0490-tools-2.js |
| cardExample | 36563 | 18 | — | 0490-tools-2.js |
| cardSection | 36581 | 1 | — | 0490-tools-2.js |
| symLearned | 36598 | 1 | — | 0490-tools-2.js |
| symDictInto | 36599 | 25 | — | 0490-tools-2.js |
| symExample | 36628 | 7 | — | 0490-tools-2.js |
| symSlider | 36636 | 28 | — | 0490-tools-2.js |
| openSymCard | 36665 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36692 | 33 | — | 0490-tools-2.js |
| openCard | 36726 | 35 | — | 0490-tools-2.js |
| autoArgs | 36762 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36763 | 27 | — | 0490-tools-2.js |
| keyWhere | 36794 | 8 | — | 0490-tools-2.js |
| howShown | 36802 | 1 | — | 0490-tools-2.js |
| howGo | 36803 | 1 | — | 0490-tools-2.js |
| howRow | 36804 | 9 | — | 0490-tools-2.js |
| cardForLine | 36814 | 24 | — | 0490-tools-2.js |
| cardKeys | 36839 | 1 | — | 0490-tools-2.js |
| cardHow | 36844 | 7 | — | 0490-tools-2.js |
| lsE | 36852 | 1 | — | 0490-tools-2.js |
| lsS | 36853 | 1 | — | 0490-tools-2.js |
| ownText | 36855 | 1 | — | 0490-tools-2.js |
| lessonFill | 36866 | 10 | — | 0490-tools-2.js |
| prHow | 36878 | 1 | — | 0490-tools-2.js |
| unitSheet | 36881 | 10 | — | 0490-tools-2.js |
| newestLine | 36894 | 1 | — | 0490-tools-2.js |
| openToolId | 36895 | 1 | — | 0490-tools-2.js |
| open3dTry | 36897 | 7 | — | 0490-tools-2.js |
| needLine | 36904 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36905 | 36 | — | 0490-tools-2.js |
| openAppCard | 36941 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36960 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36965 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36973 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36983 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37017 | 8 | — | 0500-lists.js |
| openLists | 37025 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37049 | 2 | — | 0510-result-actions.js |
| copyActs | 37051 | 1 | — | 0510-result-actions.js |
| valueSheet | 37052 | 6 | — | 0510-result-actions.js |
| resultSheet | 37066 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37079 | 7 | — | 0510-result-actions.js |
| keepResult | 37094 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37104 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37285 | 24 | — | 0520-settings.js |
| openSettings | 37309 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37518 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37560 | 1 | — | 0520-settings.js |
| updateChips | 37561 | 12 | — | 0520-settings.js |
| fitBar | 37581 | 6 | — | 0520-settings.js |
| fitEntry | 37606 | 33 | — | 0520-settings.js |
| fieldInSight | 37641 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37651 | 10 | — | 0520-settings.js |
| precisionOther | 37662 | 6 | — | 0520-settings.js |
| cycle | 37668 | 7 | — | 0520-settings.js |
| quickNow | 37679 | 1 | — | 0520-settings.js |
| quickSheet | 37680 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37702 | 6 | — | 0520-settings.js |
| saveSettings | 37713 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37731 | 5 | — | 0530-about.js |
| shareApp | 37737 | 6 | — | 0530-about.js |
| sendFeedback | 37745 | 9 | — | 0530-about.js |
| openAbout | 37754 | 53 | — | 0530-about.js |
| loadLicenses | 37808 | 10 | — | 0530-about.js |
| openLicenses | 37818 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37847 | 1 | — | 0540-pro.js |
| proPrompt | 37853 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37890 | 5 | — | 0540-pro.js |
| openTerms | 37898 | 1 | — | 0540-pro.js |
| cautionLine | 37904 | 4 | — | 0540-pro.js |
| joinSentences | 37909 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37914 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37926 | 1 | — | 0540-pro.js |
| PRO_LINE | 37928 | 24 | — | 0540-pro.js |
| PRO_INFO | 37953 | 32 | — | 0540-pro.js |
| proFeatures | 37989 | 7 | — | 0540-pro.js |
| proIco | 38019 | 6 | — | 0540-pro.js |
| freeFeatures | 38026 | 6 | — | 0540-pro.js |
| openPro | 38032 | 7 | — | 0540-pro.js |
| proStrip | 38043 | 18 | — | 0540-pro.js |
| fillPro | 38061 | 78 | — | 0540-pro.js |
| buyPro | 38139 | 4 | — | 0540-pro.js |
| restorePro | 38143 | 5 | — | 0540-pro.js |
| proChanged | 38149 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38165 | 30 | — | 0550-export.js |
| plainNumber | 38200 | 4 | — | 0550-export.js |
| clearHistImport | 38212 | 4 | histImport | 0550-export.js |
| importHistory | 38216 | 6 | histImport | 0550-export.js |
| csvContext | 38237 | 6 | — | 0550-export.js |
| readContext | 38243 | 13 | — | 0550-export.js |
| mapSnapshot | 38256 | 1 | — | 0550-export.js |
| fitFormOk | 38261 | 1 | — | 0550-export.js |
| histArith | 38262 | 1 | — | 0550-export.js |
| histValueOk | 38263 | 1 | — | 0550-export.js |
| saysExact | 38266 | 1 | — | 0550-export.js |
| keptValueOk | 38267 | 1 | — | 0550-export.js |
| histDec | 38275 | 1 | — | 0550-export.js |
| histStale | 38286 | 1 | — | 0550-export.js |
| histOwn | 38288 | 1 | — | 0550-export.js |
| histKindCell | 38289 | 1 | — | 0550-export.js |
| histValueCell | 38297 | 1 | — | 0550-export.js |
| histSolFits | 38300 | 9 | — | 0550-export.js |
| histValueFits | 38312 | 21 | — | 0550-export.js |
| histToolFromFile | 38337 | 15 | — | 0550-export.js |
| exprForm | 38356 | 1 | — | 0550-export.js |
| histKeyExpr | 38357 | 1 | — | 0550-export.js |
| histFromComma | 38359 | 7 | — | 0550-export.js |
| histFromFile | 38370 | 6 | — | 0550-export.js |
| histExprFromFile | 38379 | 4 | — | 0550-export.js |
| histMinute | 38385 | 1 | — | 0550-export.js |
| histFileSame | 38398 | 23 | — | 0550-export.js |
| histAnswerKey | 38424 | 6 | — | 0550-export.js |
| histSameLine | 38433 | 2 | — | 0550-export.js |
| renumberRead | 38439 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38454 | 6 | — | 0550-export.js |
| parseHistoryFile | 38461 | 102 | — | 0550-export.js |
| histCsvKey | 38588 | 1 | — | 0550-export.js |
| readHistoryFile | 38597 | 85 | histPinned | 0550-export.js |
| historyFileText | 38686 | 1 | — | 0550-export.js |
| exportHistory | 38689 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38713 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38718 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38726 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38736 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38742 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38751 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38769 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38799 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38822 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38834 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38845 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38886 | 7 | — | 0570-back-pause.js |
| resetKeys | 38897 | 5 | — | 0570-back-pause.js |
| resetSheet | 38902 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38927 | 12 | — | 0570-back-pause.js |
| undoReady | 38941 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38945 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38947 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38950 | 7 | — | 0570-back-pause.js |
| resetAll | 38957 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38987 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38996 | 23 | — | 0570-back-pause.js |
| defsOf | 39019 | 1 | — | 0570-back-pause.js |
| namesGone | 39021 | 10 | — | 0570-back-pause.js |
| putBackLater | 39034 | 7 | — | 0570-back-pause.js |
| lostSheet | 39043 | 10 | — | 0570-back-pause.js |
| resetUndo | 39053 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39114 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39123 | 4 | — | 0570-back-pause.js |
| plainObj | 39127 | 1 | — | 0570-back-pause.js |
| keptInner | 39129 | 1 | — | 0570-back-pause.js |
| nameOk | 39131 | 1 | — | 0570-back-pause.js |
| textOk | 39132 | 1 | — | 0570-back-pause.js |
| defVarOk | 39133 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39134 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39137 | 2 | — | 0570-back-pause.js |
| backupValue | 39140 | 57 | — | 0570-back-pause.js |
| backupCheck | 39200 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39249 | 4 | — | 0570-back-pause.js |
| utf8Size | 39274 | 10 | — | 0570-back-pause.js |
| megabytes | 39284 | 1 | — | 0570-back-pause.js |
| groupedInt | 39285 | 1 | — | 0570-back-pause.js |
| backupOver | 39287 | 35 | — | 0570-back-pause.js |
| backupData | 39323 | 24 | — | 0570-back-pause.js |
| backupExport | 39347 | 31 | — | 0570-back-pause.js |
| backupSaved | 39379 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39393 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39411 | 13 | — | 0570-back-pause.js |
| backupArrived | 39425 | 7 | — | 0570-back-pause.js |
| backupSheet | 39433 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39463 | 1 | — | 0570-back-pause.js |
| defineEach | 39465 | 13 | — | 0570-back-pause.js |
| backupApply | 39478 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39529 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39530 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39563 | 3 | — | 0580-boot.js |
| activeSkin | 39566 | 1 | — | 0580-boot.js |
| skinFace | 39568 | 6 | — | 0580-boot.js |
| openSettingAt | 39575 | 8 | — | 0580-boot.js |
| openThemes | 39584 | 5 | — | 0580-boot.js |
| closeSkinTip | 39594 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39595 | 21 | skinTip | 0580-boot.js |
| tellBars | 39619 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39629 | 7 | — | 0580-boot.js |
| addKeyHint | 39637 | 4 | — | 0580-boot.js |
| syncKeyHints | 39641 | 6 | — | 0580-boot.js |
| fitKeyHints | 39649 | 13 | — | 0580-boot.js |
| applyTheme | 39663 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39694 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39719 | 18 | — | 0580-boot.js |
| chooseLanguage | 39740 | 5 | — | 0580-boot.js |
| langAutoLabel | 39746 | 5 | — | 0580-boot.js |
| langAutoNote | 39751 | 1 | — | 0580-boot.js |
| setLanguage | 39752 | 27 | — | 0580-boot.js |
| laterScript | 39808 | 23 | — | 0580-boot.js |
| holdTaps | 39833 | 18 | — | 0580-boot.js |
| readKatex | 39852 | 19 | — | 0580-boot.js |
| wordsMoved | 39875 | 7 | — | 0580-boot.js |
| afterStart | 39882 | 1 | — | 0580-boot.js |
| boot | 39883 | 38 | — | 0580-boot.js |
| startEngine | 39923 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39925 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39972 | 7 | — | 0580-boot.js |
