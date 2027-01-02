# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,999、ページの関数の一番上の関数 1,841、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25069 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33446 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32441 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26504 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5930 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34371 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24813 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27959 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30187 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15093 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37303 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18519 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27174 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23898 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9925 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21202 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35531 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22891 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21974 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18742 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12464 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23690 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32034 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28400 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19306 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35222 | 146 | tools | 0480-tools-1.js |
| revShells | 17998 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18262 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5228 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15813 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12634 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2862 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1906 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1727 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11666 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1913 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28581 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9052 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28720 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32313 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13824 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39522 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5852 | 4 | 2 | commit, commitWork |
| stopping | 5852 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39587 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3672 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5852 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13145 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13824 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38203 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38827 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3672 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29596 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37715 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3672 | 2 | 1 | exprChanged |
| busyTimer | 5852 | 2 | 1 | commitWork |
| flashTimer | 6223 | 2 | 1 | flashRecorded |
| iRad | 16228 | 2 | 1 | computeCurveSolid |
| engineError | 37715 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1913 | 1 | 1 | insertResult |
| liveRes | 1914 | 1 | 1 | showPreview |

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
| formatProblem | 1234 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1286 | 8 | — | 0060-pro.js |
| proOffered | 1294 | 1 | — | 0060-pro.js |
| hasPro | 1295 | 1 | — | 0060-pro.js |
| proGate | 1366 | 6 | — | 0060-pro.js |
| maxPrecision | 1372 | 1 | — | 0060-pro.js |
| try3dLeft | 1382 | 4 | — | 0060-pro.js |
| can3d | 1386 | 1 | — | 0060-pro.js |
| may3d | 1388 | 1 | — | 0060-pro.js |
| open3dOk | 1390 | 6 | — | 0060-pro.js |
| startTry3d | 1396 | 6 | — | 0060-pro.js |
| endTry3d | 1403 | 7 | — | 0060-pro.js |
| showTry3d | 1410 | 1 | — | 0060-pro.js |
| trycadLeft | 1415 | 1 | — | 0060-pro.js |
| trycadMark | 1419 | 1 | — | 0060-pro.js |
| trycadWasOn | 1420 | 1 | — | 0060-pro.js |
| cadOk | 1421 | 12 | — | 0060-pro.js |
| endTrycad | 1433 | 6 | — | 0060-pro.js |
| left3d | 1441 | 6 | — | 0060-pro.js |
| reviewApi | 1471 | 4 | — | 0060-pro.js |
| reviewRec | 1475 | 1 | — | 0060-pro.js |
| installTime | 1483 | 6 | — | 0060-pro.js |
| reviewWhy | 1490 | 22 | — | 0060-pro.js |
| reviewMoment | 1513 | 6 | — | 0060-pro.js |
| askReview | 1519 | 6 | — | 0060-pro.js |
| reviewNote | 1525 | 1 | — | 0060-pro.js |
| noteUse | 1531 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1536 | 9 | — | 0060-pro.js |
| reviewDone | 1546 | 7 | — | 0060-pro.js |
| decimalsOnly | 1560 | 1 | — | 0060-pro.js |
| withFraction | 1562 | 1 | — | 0060-pro.js |
| optsFor | 1563 | 4 | — | 0060-pro.js |
| addNotes | 1570 | 4 | — | 0060-pro.js |
| exactBeside | 1577 | 4 | — | 0060-pro.js |
| plainerForms | 1581 | 19 | — | 0060-pro.js |
| engineOpts | 1600 | 7 | — | 0060-pro.js |
| timeLimit | 1632 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1650 | 14 | — | 0070-history.js |
| histLineCheck | 1692 | 16 | — | 0070-history.js |
| validAnsNo | 1708 | 1 | — | 0070-history.js |
| histNoOf | 1726 | 1 | — | 0070-history.js |
| numberLines | 1729 | 6 | histNo | 0070-history.js |
| ansSkip | 1744 | 1 | — | 0070-history.js |
| setAnsNos | 1753 | 4 | ansNos | 0070-history.js |
| ansOf | 1759 | 13 | — | 0070-history.js |
| ansFollowHistory | 1774 | 9 | — | 0070-history.js |
| ansOfNow | 1784 | 7 | — | 0070-history.js |
| keepAsAns | 1793 | 15 | — | 0070-history.js |
| ansAgain | 1808 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1831 | 6 | — | 0070-history.js |
| ansNowAt | 1838 | 6 | — | 0070-history.js |
| toAsk | 1859 | 1 | — | 0070-history.js |
| askUses | 1860 | 16 | — | 0070-history.js |
| saveHistoryNow | 1877 | 1 | — | 0070-history.js |
| trimHistory | 1880 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1939 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1945 | 1 | — | 0080-elements-1.js |
| histUser | 1946 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1947 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1973 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2014 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2020 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2041 | 1 | — | 0080-elements-1.js |
| pinchApply | 2044 | 9 | — | 0080-elements-1.js |
| freezeLong | 2057 | 9 | — | 0080-elements-1.js |
| thawLong | 2066 | 1 | — | 0080-elements-1.js |
| bindPinch | 2067 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2177 | 1 | — | 0080-elements-1.js |
| makeKey | 2216 | 49 | — | 0080-elements-1.js |
| bindPress | 2268 | 25 | — | 0080-elements-1.js |
| openVarPop | 2296 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2309 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2315 | 1 | — | 0080-elements-1.js |
| symPage | 2319 | 23 | — | 0080-elements-1.js |
| symFindKey | 2344 | 1 | — | 0080-elements-1.js |
| openSymFind | 2345 | 14 | — | 0080-elements-1.js |
| symFields | 2361 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2379 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2425 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2448 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2449 | 12 | — | 0080-elements-1.js |
| setPage | 2461 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2474 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2487 | 9 | — | 0080-elements-1.js |
| progOn | 2507 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2508 | 4 | — | 0080-elements-1.js |
| progType | 2513 | 7 | — | 0080-elements-1.js |
| progInt | 2521 | 5 | — | 0080-elements-1.js |
| progParts | 2526 | 11 | — | 0080-elements-1.js |
| progBand | 2538 | 10 | progEl | 0080-elements-1.js |
| progSave | 2548 | 1 | — | 0080-elements-1.js |
| rpnClean | 2564 | 10 | — | 0080-elements-1.js |
| rpnItem | 2575 | 8 | — | 0080-elements-1.js |
| rpnLine | 2584 | 1 | — | 0080-elements-1.js |
| rpnFill | 2586 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2593 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2600 | 1 | — | 0080-elements-1.js |
| rpnSave | 2602 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2603 | 1 | — | 0080-elements-1.js |
| rpnKey | 2607 | 7 | — | 0080-elements-1.js |
| rpnArg | 2617 | 14 | — | 0080-elements-1.js |
| rpnWork | 2634 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2644 | 1 | — | 0080-elements-1.js |
| rpnTake | 2645 | 16 | — | 0080-elements-1.js |
| rpnOp | 2661 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2686 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2697 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2708 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2714 | 7 | — | 0080-elements-1.js |
| rpnShown | 2725 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2738 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2767 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2770 | 6 | — | 0080-elements-1.js |
| progRefresh | 2777 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2782 | 37 | — | 0080-elements-1.js |
| stepArrow | 2822 | 1 | — | 0080-elements-1.js |
| setExpr | 2854 | 5 | — | 0080-elements-1.js |
| nfOpts | 2863 | 1 | — | 0080-elements-1.js |
| tgt | 2867 | 1 | — | 0080-elements-1.js |
| boxed | 2867 | 1 | — | 0080-elements-1.js |
| targetChanged | 2870 | 1 | — | 0080-elements-1.js |
| boxSelected | 2872 | 1 | — | 0080-elements-1.js |
| stepOver | 2874 | 1 | — | 0080-elements-1.js |
| insert | 2875 | 41 | — | 0080-elements-1.js |
| naturalKey | 2921 | 17 | — | 0080-elements-1.js |
| naturalMove | 2940 | 11 | — | 0080-elements-1.js |
| mlOn | 2959 | 1 | — | 0080-elements-1.js |
| mlSetup | 2969 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3000 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3002 | 1 | — | 0080-elements-1.js |
| mlFromField | 3006 | 23 | — | 0080-elements-1.js |
| mlPlain | 3029 | 5 | — | 0080-elements-1.js |
| mlChanged | 3036 | 9 | — | 0080-elements-1.js |
| mlText | 3045 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3046 | 2 | — | 0080-elements-1.js |
| mlWords | 3049 | 5 | — | 0080-elements-1.js |
| mlInsert | 3055 | 15 | — | 0080-elements-1.js |
| mlAction | 3071 | 8 | — | 0080-elements-1.js |
| action | 3079 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3170 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3284 | 14 | — | 0080-elements-1.js |
| autosize | 3298 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3320 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3327 | 15 | — | 0080-elements-1.js |
| revealX | 3342 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3365 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3404 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3405 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3441 | 1 | — | 0086-key-modes.js |
| kmParen | 3443 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3449 | 5 | — | 0086-key-modes.js |
| kmBuild | 3454 | 12 | — | 0086-key-modes.js |
| firstModes | 3475 | 5 | — | 0086-key-modes.js |
| kmTitle | 3488 | 1 | — | 0086-key-modes.js |
| kmChoose | 3489 | 5 | — | 0086-key-modes.js |
| kmSet | 3494 | 5 | — | 0086-key-modes.js |
| kmSync | 3500 | 24 | — | 0086-key-modes.js |
| kmLeave | 3525 | 1 | — | 0086-key-modes.js |
| focusExpr | 3526 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3540 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3560 | 9 | — | 0090-elements-2.js |
| givenRead | 3576 | 61 | — | 0090-elements-2.js |
| stopped | 3638 | 1 | — | 0090-elements-2.js |
| partOnly | 3640 | 14 | — | 0090-elements-2.js |
| leftOver | 3655 | 4 | — | 0090-elements-2.js |
| normalizeField | 3662 | 7 | — | 0090-elements-2.js |
| draftNow | 3674 | 1 | — | 0090-elements-2.js |
| syncTyping | 3715 | 1 | — | 0090-elements-2.js |
| widthsNow | 3720 | 1 | — | 0090-elements-2.js |
| exprChanged | 3723 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3747 | 1 | — | 0090-elements-2.js |
| asRead | 3748 | 1 | — | 0090-elements-2.js |
| treeProblem | 3769 | 30 | — | 0090-elements-2.js |
| isOpen | 3800 | 1 | — | 0090-elements-2.js |
| updateMathView | 3804 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3837 | 9 | — | 0090-elements-2.js |
| mathMarks | 3849 | 9 | — | 0090-elements-2.js |
| naturalSource | 3864 | 8 | — | 0090-elements-2.js |
| revealAt | 3872 | 10 | — | 0090-elements-2.js |
| revealIn | 3883 | 5 | — | 0090-elements-2.js |
| inputNotes | 3934 | 72 | — | 0090-elements-2.js |
| withNotes | 4008 | 10 | — | 0090-elements-2.js |
| previewFor | 4020 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4045 | 9 | — | 0090-elements-2.js |
| previewRefs | 4057 | 9 | — | 0090-elements-2.js |
| stopPreview | 4068 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4069 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4108 | 17 | — | 0090-elements-2.js |
| resultOf | 4127 | 1 | — | 0090-elements-2.js |
| shownText | 4128 | 6 | — | 0090-elements-2.js |
| displayResult | 4134 | 7 | — | 0090-elements-2.js |
| typedAgain | 4145 | 5 | — | 0090-elements-2.js |
| copyResultText | 4150 | 5 | — | 0090-elements-2.js |
| latexOf | 4158 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4192 | 20 | — | 0090-elements-2.js |
| ungroupText | 4214 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4220 | 4 | — | 0090-elements-2.js |
| resultText | 4224 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4235 | 40 | — | 0090-elements-2.js |
| supText | 4288 | 1 | — | 0090-elements-2.js |
| topApprox | 4290 | 13 | — | 0090-elements-2.js |
| answerWords | 4306 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4314 | 1 | — | 0090-elements-2.js |
| solved | 4315 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4318 | 1 | — | 0090-elements-2.js |
| resultLines | 4328 | 7 | — | 0090-elements-2.js |
| hasUnits | 4336 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4344 | 7 | — | 0090-elements-2.js |
| numberNodes | 4354 | 41 | — | 0090-elements-2.js |
| plainInto | 4396 | 14 | — | 0090-elements-2.js |
| groupText | 4416 | 14 | — | 0090-elements-2.js |
| mathWords | 4434 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4498 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4529 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4566 | 13 | — | 0090-elements-2.js |
| showResult | 4580 | 9 | — | 0090-elements-2.js |
| nearFit | 4589 | 12 | — | 0090-elements-2.js |
| showOnly | 4601 | 20 | — | 0090-elements-2.js |
| showReply | 4621 | 1 | — | 0090-elements-2.js |
| fitLines | 4624 | 37 | — | 0090-elements-2.js |
| isMathWord | 4664 | 1 | — | 0090-elements-2.js |
| mathResult | 4667 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4882 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4883 | 6 | — | 0090-elements-2.js |
| argName | 4969 | 8 | — | 0090-elements-2.js |
| argNames | 4977 | 1 | — | 0090-elements-2.js |
| kindText | 4978 | 7 | — | 0090-elements-2.js |
| lineMessage | 4988 | 1 | — | 0090-elements-2.js |
| localMessage | 4989 | 1 | — | 0090-elements-2.js |
| engineMessage | 4990 | 16 | — | 0090-elements-2.js |
| sayable | 5014 | 1 | — | 0090-elements-2.js |
| POLE | 5015 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5016 | 1 | — | 0090-elements-2.js |
| typedCall | 5018 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5022 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5033 | 1 | — | 0100-giac-1.js |
| casKind | 5037 | 4 | — | 0100-giac-1.js |
| lateReply | 5041 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5043 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5056 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5057 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5067 | 7 | — | 0100-giac-1.js |
| casHint | 5075 | 13 | — | 0100-giac-1.js |
| casLoad | 5091 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5095 | 9 | — | 0100-giac-1.js |
| casFailText | 5106 | 1 | — | 0100-giac-1.js |
| casPlain | 5113 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5114 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5119 | 6 | — | 0100-giac-1.js |
| casChecks | 5128 | 1 | — | 0100-giac-1.js |
| casSame | 5129 | 1 | — | 0100-giac-1.js |
| casClose | 5129 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5130 | 1 | — | 0100-giac-1.js |
| casCheck | 5130 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5137 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5167 | 21 | — | 0100-giac-1.js |
| casAngled | 5193 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5199 | 16 | — | 0100-giac-1.js |
| casSigned | 5218 | 9 | — | 0100-giac-1.js |
| casTry | 5228 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5376 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5399 | 65 | — | 0100-giac-1.js |
| whyNone | 5465 | 6 | — | 0100-giac-1.js |
| topArgs | 5472 | 10 | — | 0100-giac-1.js |
| orderNote | 5484 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5487 | 1 | — | 0100-giac-1.js |
| engineForm | 5488 | 1 | — | 0100-giac-1.js |
| exactAgain | 5499 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5510 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5548 | 15 | — | 0100-giac-1.js |
| quantityName | 5563 | 1 | — | 0100-giac-1.js |
| dimText | 5565 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5577 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5587 | 11 | — | 0100-giac-1.js |
| targetOf | 5599 | 19 | — | 0100-giac-1.js |
| dimSum | 5619 | 1 | — | 0100-giac-1.js |
| powersOf | 5620 | 1 | — | 0100-giac-1.js |
| sourceOf | 5622 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5641 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5642 | 1 | — | 0100-giac-1.js |
| otherKind | 5643 | 1 | — | 0100-giac-1.js |
| nearKind | 5646 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5704 | 25 | — | 0100-giac-1.js |
| showPreview | 5737 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5747 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5748 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5749 | 39 | — | 0100-giac-1.js |
| inchHint | 5791 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5805 | 1 | — | 0100-giac-1.js |
| symbolNote | 5808 | 21 | — | 0100-giac-1.js |
| inNote | 5830 | 4 | — | 0100-giac-1.js |
| inchNote | 5834 | 10 | — | 0100-giac-1.js |
| cutMessage | 5845 | 6 | — | 0100-giac-1.js |
| STARTING | 5852 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5867 | 1 | — | 0100-giac-1.js |
| fieldStep | 5868 | 1 | — | 0100-giac-1.js |
| later | 5869 | 1 | — | 0100-giac-1.js |
| waits | 5870 | 1 | — | 0100-giac-1.js |
| commit | 5891 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5910 | 5 | — | 0100-giac-1.js |
| unanswered | 5917 | 7 | — | 0100-giac-1.js |
| exactCame | 5927 | 3 | — | 0100-giac-1.js |
| commitWork | 5930 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6215 | 1 | — | 0100-giac-1.js |
| keptStale | 6216 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6220 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6224 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6235 | 11 | — | 0100-giac-1.js |
| keepLine | 6246 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6287 | 20 | — | 0100-giac-1.js |
| releaseKept | 6309 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6342 | 1 | — | 0100-giac-1.js |
| keptCut | 6349 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6400 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6425 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6458 | 16 | — | 0100-giac-1.js |
| definitionKept | 6476 | 23 | — | 0100-giac-1.js |
| definitionMade | 6499 | 11 | — | 0100-giac-1.js |
| setInput | 6510 | 13 | — | 0100-giac-1.js |
| hasAns | 6529 | 1 | — | 0110-giac-2.js |
| ansResolved | 6530 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6551 | 7 | — | 0110-giac-2.js |
| announce | 6583 | 7 | — | 0110-giac-2.js |
| formBoxes | 6616 | 1 | — | 0110-giac-2.js |
| cfRow | 6618 | 1 | — | 0110-giac-2.js |
| cfCol | 6619 | 1 | — | 0110-giac-2.js |
| cfOp | 6620 | 1 | — | 0110-giac-2.js |
| cfBig | 6621 | 1 | — | 0110-giac-2.js |
| cfT | 6622 | 1 | — | 0110-giac-2.js |
| cfLbl | 6623 | 1 | — | 0110-giac-2.js |
| textWidth | 6723 | 1 | — | 0110-giac-2.js |
| cfTeX | 6725 | 1 | — | 0110-giac-2.js |
| renderTeX | 6726 | 4 | — | 0110-giac-2.js |
| scanBox | 6734 | 11 | — | 0110-giac-2.js |
| boxText | 6746 | 5 | — | 0110-giac-2.js |
| asUnknown | 6754 | 5 | — | 0110-giac-2.js |
| formUnknown | 6762 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6764 | 9 | — | 0110-giac-2.js |
| formVar | 6774 | 5 | — | 0110-giac-2.js |
| formValue | 6779 | 10 | — | 0110-giac-2.js |
| eqNames | 6790 | 4 | — | 0110-giac-2.js |
| countEq | 6794 | 1 | — | 0110-giac-2.js |
| formProblems | 6796 | 36 | — | 0110-giac-2.js |
| formMissing | 6833 | 9 | — | 0110-giac-2.js |
| openForm | 6843 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6966 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7028 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7052 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7102 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7106 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7141 | 7 | — | 0110-giac-2.js |
| showCellPos | 7148 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7153 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7182 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7192 | 1 | — | 0110-giac-2.js |
| buildEquations | 7193 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7227 | 2 | — | 0110-giac-2.js |
| removeEquation | 7229 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7240 | 6 | — | 0110-giac-2.js |
| eqSide | 7247 | 5 | — | 0110-giac-2.js |
| solveExpr | 7252 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7266 | 4 | — | 0110-giac-2.js |
| closeForm | 7270 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7282 | 4 | — | 0110-giac-2.js |
| focusBox | 7289 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7298 | 11 | — | 0110-giac-2.js |
| formEnter | 7312 | 17 | — | 0110-giac-2.js |
| formChanged | 7329 | 68 | — | 0110-giac-2.js |
| revealResult | 7401 | 14 | — | 0110-giac-2.js |
| formInsert | 7416 | 16 | — | 0110-giac-2.js |
| formCalculate | 7432 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7465 | 8 | — | 0110-giac-2.js |
| formRestore | 7473 | 8 | — | 0110-giac-2.js |
| formRemember | 7482 | 19 | — | 0110-giac-2.js |
| keepDraft | 7504 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7509 | 5 | — | 0110-giac-2.js |
| formStep | 7515 | 14 | — | 0110-giac-2.js |
| formClear | 7529 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7540 | 23 | — | 0110-giac-2.js |
| matrixCells | 7564 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7574 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7587 | 8 | — | 0110-giac-2.js |
| tableIn | 7604 | 18 | — | 0110-giac-2.js |
| splitRow | 7622 | 1 | — | 0110-giac-2.js |
| pasteValue | 7638 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7646 | 10 | — | 0110-giac-2.js |
| pastedValues | 7657 | 7 | — | 0110-giac-2.js |
| pastedCells | 7665 | 8 | — | 0110-giac-2.js |
| pasteText | 7675 | 6 | — | 0110-giac-2.js |
| clipApi | 7684 | 1 | — | 0110-giac-2.js |
| clipShow | 7687 | 4 | — | 0110-giac-2.js |
| clipLook | 7691 | 8 | — | 0110-giac-2.js |
| clipPaste | 7699 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7712 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7781 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7790 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7819 | 27 | — | 0110-giac-2.js |
| parseBlock | 7847 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7861 | 21 | — | 0110-giac-2.js |
| formPaste | 7882 | 28 | — | 0110-giac-2.js |
| splitTop | 7912 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7923 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7966 | 9 | — | 0110-giac-2.js |
| hasX | 7981 | 1 | — | 0110-giac-2.js |
| r6 | 7982 | 1 | — | 0110-giac-2.js |
| eqVars | 7983 | 4 | — | 0110-giac-2.js |
| formGraphable | 7987 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8007 | 12 | — | 0110-giac-2.js |
| around | 8019 | 1 | — | 0110-giac-2.js |
| pairText | 8021 | 1 | — | 0110-giac-2.js |
| formGraph | 8022 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8106 | 11 | — | 0120-giac-3.js |
| plotSystem | 8118 | 15 | — | 0120-giac-3.js |
| matrixRows | 8144 | 15 | — | 0120-giac-3.js |
| graphRoute | 8159 | 39 | — | 0120-giac-3.js |
| graphOf | 8198 | 23 | — | 0120-giac-3.js |
| graphLabel | 8222 | 2 | — | 0120-giac-3.js |
| plottable | 8229 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8241 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8258 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8265 | 1 | — | 0120-giac-3.js |
| beforeClose | 8267 | 4 | — | 0120-giac-3.js |
| selectBox | 8273 | 17 | — | 0120-giac-3.js |
| firstPart | 8292 | 1 | — | 0120-giac-3.js |
| referenceParts | 8306 | 1 | — | 0120-giac-3.js |
| referenceText | 8307 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8308 | 1 | — | 0120-giac-3.js |
| lineRefs | 8310 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8311 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8338 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8360 | 1 | — | 0120-giac-3.js |
| asValue | 8363 | 1 | — | 0120-giac-3.js |
| refsPut | 8365 | 23 | — | 0120-giac-3.js |
| putAns | 8394 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8405 | 1 | — | 0120-giac-3.js |
| isOwnName | 8416 | 1 | — | 0120-giac-3.js |
| ansApart | 8417 | 1 | — | 0120-giac-3.js |
| ansFixed | 8418 | 12 | — | 0120-giac-3.js |
| ansNot | 8430 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8444 | 1 | — | 0120-giac-3.js |
| hasConstant | 8477 | 4 | — | 0120-giac-3.js |
| rowValue | 8482 | 9 | — | 0120-giac-3.js |
| wrapValue | 8496 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8499 | 7 | — | 0120-giac-3.js |
| roundHowText | 8507 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8513 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8519 | 1 | — | 0120-giac-3.js |
| sureZeros | 8524 | 6 | — | 0120-giac-3.js |
| endsOf | 8531 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8535 | 1 | — | 0120-giac-3.js |
| farFrom | 8537 | 8 | — | 0120-giac-3.js |
| halfUlp | 8546 | 1 | — | 0120-giac-3.js |
| keptValue | 8554 | 11 | — | 0120-giac-3.js |
| applyUnc | 8567 | 1 | — | 0120-giac-3.js |
| settlePM | 8572 | 1 | — | 0120-giac-3.js |
| settleUnc | 8577 | 24 | — | 0120-giac-3.js |
| pmRight | 8618 | 1 | — | 0120-giac-3.js |
| lossKind | 8619 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8634 | 1 | — | 0120-giac-3.js |
| lossFound | 8638 | 18 | — | 0120-giac-3.js |
| settleLoss | 8658 | 35 | — | 0120-giac-3.js |
| lossPreview | 8695 | 6 | — | 0120-giac-3.js |
| decParts | 8703 | 1 | — | 0120-giac-3.js |
| sigDigits | 8705 | 1 | — | 0120-giac-3.js |
| roundSig | 8707 | 1 | — | 0120-giac-3.js |
| decAgree | 8709 | 1 | — | 0120-giac-3.js |
| curPrecision | 8711 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8715 | 1 | — | 0120-giac-3.js |
| ansBack | 8731 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8748 | 1 | — | 0120-giac-3.js |
| bigGet | 8754 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8757 | 1 | — | 0120-giac-3.js |
| bigTried | 8758 | 1 | — | 0120-giac-3.js |
| hpGet | 8759 | 1 | — | 0120-giac-3.js |
| selUnc | 8763 | 5 | — | 0120-giac-3.js |
| lineUsable | 8769 | 1 | — | 0120-giac-3.js |
| refApprox | 8771 | 7 | — | 0120-giac-3.js |
| refineRefs | 8782 | 36 | — | 0120-giac-3.js |
| askExact | 8828 | 8 | — | 0120-giac-3.js |
| askValue | 8836 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8852 | 23 | — | 0120-giac-3.js |
| knowSure | 8877 | 26 | — | 0120-giac-3.js |
| sureRefs | 8904 | 6 | — | 0120-giac-3.js |
| lineAgain | 8915 | 1 | — | 0120-giac-3.js |
| ungrouped | 8916 | 1 | — | 0120-giac-3.js |
| bigExact | 8917 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8958 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8970 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8976 | 4 | — | 0120-giac-3.js |
| insertResult | 8981 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9019 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9028 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9030 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9036 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9037 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9045 | 1 | — | 0120-giac-3.js |
| renderHistory | 9053 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9092 | 6 | — | 0120-giac-3.js |
| drawOlder | 9098 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9115 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9119 | 12 | — | 0120-giac-3.js |
| seenExpr | 9132 | 1 | — | 0120-giac-3.js |
| historyItem | 9134 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9199 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9225 | 16 | — | 0120-giac-3.js |
| oneItems | 9248 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9249 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9250 | 11 | — | 0120-giac-3.js |
| oneLines | 9261 | 19 | — | 0120-giac-3.js |
| edgeFade | 9282 | 6 | — | 0120-giac-3.js |
| fadeSel | 9292 | 1 | — | 0120-giac-3.js |
| fadesIn | 9293 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9306 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9319 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9353 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9375 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9376 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9384 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9419 | 1 | — | 0120-giac-3.js |
| historyMenu | 9420 | 93 | — | 0120-giac-3.js |
| functionOfX | 9515 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9524 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9539 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9598 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9608 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9620 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9635 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9640 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9653 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9655 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9668 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9671 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9692 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9698 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9699 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9706 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9736 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9737 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9741 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9759 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9877 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9925 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10114 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10177 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10212 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10233 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11347 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11361 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11370 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11371 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11388 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11392 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11393 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11405 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11415 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11477 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11517 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11650 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11687 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11694 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11695 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11707 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11708 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11709 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11710 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11716 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11745 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11757 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11767 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11783 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11837 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11878 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11887 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11896 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11905 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11915 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11931 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11939 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11945 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11961 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11965 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11977 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11978 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11980 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11983 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11989 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12005 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12006 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12008 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12015 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12036 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12047 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12058 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12081 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12091 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12101 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12108 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12116 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12117 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12166 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12170 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12182 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12236 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12248 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12266 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12267 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12268 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12268 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12268 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12272 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12283 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12284 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12290 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12307 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12314 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12325 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12333 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12361 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12363 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12377 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12392 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12425 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12439 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12446 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12447 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12459 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12464 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12626 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12636 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12654 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12663 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12684 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12690 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12711 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12717 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12727 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12742 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12775 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12780 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12819 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12847 | 4 | — | 0150-a-line-of-the.js |
| layers | 12851 | 17 | — | 0150-a-line-of-the.js |
| panel | 12870 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12915 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12990 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13021 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13038 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13089 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13119 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13146 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13151 | 14 | — | 0160-examples.js |
| runStarter | 13165 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13175 | 1 | — | 0160-examples.js |
| useExample | 13317 | 4 | — | 0160-examples.js |
| openExamples | 13321 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13357 | 8 | — | 0170-catalogs.js |
| readCatalog | 13372 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13438 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13446 | 7 | — | 0170-catalogs.js |
| catName | 13494 | 1 | — | 0170-catalogs.js |
| openCatalog | 13664 | 67 | — | 0170-catalogs.js |
| localName | 13736 | 8 | — | 0170-catalogs.js |
| catalogRow | 13744 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13784 | 6 | — | 0170-catalogs.js |
| argSep | 13792 | 1 | — | 0170-catalogs.js |
| syntaxText | 13793 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13804 | 4 | — | 0170-catalogs.js |
| useItem | 13808 | 5 | — | 0170-catalogs.js |
| unitText | 13851 | 5 | — | 0170-catalogs.js |
| loadSugData | 13856 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13863 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13891 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13907 | 15 | — | 0170-catalogs.js |
| unitsIn | 13924 | 14 | — | 0170-catalogs.js |
| unitNote | 13938 | 1 | — | 0170-catalogs.js |
| conversionChips | 13978 | 13 | — | 0170-catalogs.js |
| nameChips | 13993 | 40 | — | 0170-catalogs.js |
| ownChips | 14034 | 7 | — | 0170-catalogs.js |
| unitCategory | 14042 | 4 | — | 0170-catalogs.js |
| showSuggest | 14046 | 11 | — | 0170-catalogs.js |
| applySuggest | 14058 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14084 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14126 | 62 | — | 0170-catalogs.js |
| argContext | 14194 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14212 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14249 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14283 | 1 | — | 0180-plot.js |
| topParts | 14285 | 12 | — | 0180-plot.js |
| topEquals | 14298 | 9 | — | 0180-plot.js |
| polarText | 14308 | 1 | — | 0180-plot.js |
| lineItems | 14310 | 28 | — | 0180-plot.js |
| equal2dKey | 14342 | 1 | — | 0180-plot.js |
| equal2dFor | 14343 | 9 | — | 0180-plot.js |
| plotItems | 14352 | 7 | — | 0180-plot.js |
| itemDefines | 14362 | 1 | — | 0180-plot.js |
| boxKind | 14377 | 1 | — | 0180-plot.js |
| tRange | 14379 | 1 | — | 0180-plot.js |
| sampleCurve | 14381 | 28 | — | 0180-plot.js |
| marchCells | 14411 | 48 | — | 0180-plot.js |
| gridAxis | 14459 | 1 | — | 0180-plot.js |
| computeImplicit | 14461 | 50 | — | 0180-plot.js |
| implicitWindow | 14512 | 8 | — | 0180-plot.js |
| shownExpr | 14523 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14535 | 1 | — | 0190-sliders.js |
| fkLetters | 14538 | 4 | — | 0190-sliders.js |
| sliderLetters | 14542 | 10 | — | 0190-sliders.js |
| withSliders | 14553 | 4 | — | 0190-sliders.js |
| sliderOf | 14560 | 9 | — | 0190-sliders.js |
| sliderSet | 14569 | 5 | — | 0190-sliders.js |
| sliderValues | 14574 | 5 | — | 0190-sliders.js |
| sliderShown | 14579 | 1 | — | 0190-sliders.js |
| sliderBox | 14582 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14710 | 22 | — | 0190-sliders.js |
| sliderGif | 14734 | 39 | — | 0190-sliders.js |
| frameWithBand | 14774 | 12 | — | 0190-sliders.js |
| closedCurve | 14788 | 6 | — | 0190-sliders.js |
| selfCrossings | 14800 | 35 | — | 0190-sliders.js |
| crossesItself | 14835 | 40 | — | 0190-sliders.js |
| polarCover | 14884 | 42 | — | 0190-sliders.js |
| overlapShare | 14926 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14966 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14997 | 1 | — | 0190-sliders.js |
| curveValue | 14998 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15019 | 23 | — | 0190-sliders.js |
| computeCurves | 15042 | 12 | — | 0190-sliders.js |
| curvesBox | 15055 | 8 | — | 0190-sliders.js |
| drawCurves | 15063 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15083 | 10 | — | 0190-sliders.js |
| openPlot | 15093 | 213 | — | 0190-sliders.js |
| openPlotWith | 15314 | 30 | — | 0190-sliders.js |
| askEngine | 15349 | 4 | — | 0190-sliders.js |
| askNumber | 15358 | 4 | — | 0190-sliders.js |
| askText | 15364 | 1 | — | 0190-sliders.js |
| withoutC | 15368 | 8 | — | 0190-sliders.js |
| applyPending | 15377 | 45 | — | 0190-sliders.js |
| compute | 15436 | 100 | — | 0190-sliders.js |
| autoView | 15536 | 50 | — | 0190-sliders.js |
| ctlRoom | 15587 | 4 | — | 0190-sliders.js |
| withoutRoom | 15592 | 5 | — | 0190-sliders.js |
| gifRoom | 15598 | 5 | — | 0190-sliders.js |
| niceStep | 15603 | 6 | — | 0190-sliders.js |
| fmt | 15610 | 7 | — | 0190-sliders.js |
| gridValues | 15619 | 8 | — | 0190-sliders.js |
| viewOk | 15628 | 4 | — | 0190-sliders.js |
| draw | 15632 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15743 | 27 | — | 0190-sliders.js |
| shortValue | 15772 | 10 | — | 0190-sliders.js |
| zoom | 15782 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15813 | 134 | — | 0190-sliders.js |
| showPoint | 15947 | 22 | — | 0190-sliders.js |
| setItems | 15970 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16002 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16050 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16051 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16056 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16075 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16079 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16080 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16095 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16124 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16138 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16163 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16226 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16231 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16232 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16234 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16238 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16250 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16264 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16270 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16279 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16305 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16323 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16347 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16359 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16368 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16371 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16373 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16381 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16401 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16424 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16432 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16434 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16448 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16474 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16476 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16482 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16504 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16506 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16526 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16549 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16555 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16563 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16585 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16616 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16622 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16632 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16664 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16684 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16686 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16696 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16714 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16722 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16731 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16761 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16773 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16786 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16788 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16793 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16799 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16800 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16802 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16803 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16810 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16820 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16828 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16880 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16901 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16906 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16914 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16929 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16961 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17030 | 65 | — | 0230-area.js |
| syncAreaBox | 17096 | 8 | — | 0230-area.js |
| setAreaOpen | 17106 | 11 | — | 0230-area.js |
| revToggled | 17119 | 11 | — | 0230-area.js |
| revFailed | 17138 | 6 | — | 0230-area.js |
| revLit | 17144 | 1 | — | 0230-area.js |
| revTo3d | 17145 | 25 | — | 0230-area.js |
| revHint | 17172 | 13 | — | 0230-area.js |
| revReady | 17187 | 7 | — | 0230-area.js |
| buildShapes | 17198 | 27 | — | 0230-area.js |
| buildShapes2d | 17225 | 1 | — | 0230-area.js |
| drawShape2d | 17228 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17240 | 23 | — | 0230-area.js |
| areaG | 17263 | 1 | — | 0230-area.js |
| areaTyped | 17267 | 1 | — | 0230-area.js |
| areaPairChanged | 17268 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17340 | 16 | — | 0230-area.js |
| findCrossings | 17360 | 52 | — | 0230-area.js |
| crossingsOver | 17415 | 12 | — | 0230-area.js |
| short | 17428 | 1 | — | 0230-area.js |
| splitRoots | 17430 | 8 | — | 0230-area.js |
| computeArea | 17441 | 12 | — | 0230-area.js |
| areaNotDrawn | 17454 | 10 | — | 0230-area.js |
| areaKey | 17465 | 4 | — | 0230-area.js |
| showAreaMode | 17469 | 7 | — | 0230-area.js |
| setAreaMode | 17476 | 11 | — | 0230-area.js |
| revealArea | 17488 | 9 | — | 0230-area.js |
| computeAreaOnly | 17498 | 95 | — | 0230-area.js |
| seriesY | 17595 | 11 | — | 0230-area.js |
| drawArea | 17606 | 88 | — | 0230-area.js |
| fmtK | 17695 | 5 | — | 0230-area.js |
| revState | 17701 | 4 | — | 0230-area.js |
| revUndoable | 17705 | 12 | — | 0230-area.js |
| revRestore | 17717 | 7 | — | 0230-area.js |
| revOpen | 17725 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17744 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17745 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17747 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17752 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17764 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17767 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17780 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17795 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17844 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17851 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17858 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17869 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17892 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17913 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17927 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17937 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17941 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17996 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17998 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18144 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18171 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18262 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18408 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18440 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18453 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18469 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18470 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18472 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18484 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18497 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18504 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18508 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18519 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18725 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18742 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18908 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18926 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18929 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18953 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18973 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18980 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19005 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19018 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19084 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19197 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19232 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19245 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19275 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19297 | 1 | — | 0260-volume.js |
| shapeTo3d | 19299 | 7 | — | 0260-volume.js |
| buildVolume3d | 19306 | 146 | — | 0260-volume.js |
| volumeAuto | 19454 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19466 | 7 | — | 0260-volume.js |
| drawSphere | 19475 | 26 | — | 0260-volume.js |
| clearVolume | 19502 | 8 | — | 0260-volume.js |
| setVolumeShade | 19512 | 15 | — | 0260-volume.js |
| solidNow | 19535 | 7 | — | 0260-volume.js |
| showSolidValues | 19542 | 17 | — | 0260-volume.js |
| solidRefresh | 19560 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19565 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19572 | 30 | — | 0260-volume.js |
| volumeSetup | 19603 | 10 | — | 0260-volume.js |
| realRegion | 19623 | 10 | — | 0260-volume.js |
| findRealRegion | 19633 | 58 | — | 0260-volume.js |
| signChanges | 19692 | 9 | — | 0260-volume.js |
| polar | 19701 | 1 | — | 0260-volume.js |
| regionExpr | 19704 | 6 | — | 0260-volume.js |
| regionNumeric | 19712 | 10 | — | 0260-volume.js |
| regionDigits | 19723 | 1 | — | 0260-volume.js |
| regionExact | 19729 | 1 | — | 0260-volume.js |
| regionIntegral | 19732 | 8 | — | 0260-volume.js |
| aboutValue | 19741 | 1 | — | 0260-volume.js |
| computeVolume | 19744 | 32 | — | 0260-volume.js |
| encOffer | 19779 | 9 | — | 0260-volume.js |
| computeSurface | 19790 | 71 | — | 0260-volume.js |
| encD | 19884 | 1 | — | 0260-volume.js |
| encGrid | 19886 | 5 | — | 0260-volume.js |
| encParts | 19892 | 22 | — | 0260-volume.js |
| encEdge | 19916 | 14 | — | 0260-volume.js |
| nearSimples | 19931 | 12 | — | 0260-volume.js |
| nearSimple | 19943 | 1 | — | 0260-volume.js |
| shiftSq | 19945 | 1 | — | 0260-volume.js |
| encValues | 19947 | 1 | — | 0260-volume.js |
| encRound | 19949 | 39 | — | 0260-volume.js |
| encRect | 19990 | 33 | — | 0260-volume.js |
| encSum | 20025 | 28 | — | 0260-volume.js |
| encNumeric | 20055 | 6 | — | 0260-volume.js |
| encText | 20062 | 12 | — | 0260-volume.js |
| encExpr | 20076 | 13 | — | 0260-volume.js |
| encIntegral | 20091 | 20 | — | 0260-volume.js |
| encRegion | 20114 | 34 | — | 0260-volume.js |
| computeEnclosed | 20149 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20239 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20240 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20253 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20265 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20286 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20288 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20388 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20461 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20478 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20478 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20480 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20488 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20503 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20511 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20517 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20552 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20562 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20574 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20658 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20664 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20673 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20752 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20754 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20763 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20788 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20819 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20885 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20905 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20918 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20929 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20930 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20936 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20994 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20995 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20995 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20996 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20997 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20998 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20999 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21036 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21050 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21051 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21057 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21081 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21090 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21125 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21132 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21135 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21142 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21160 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21167 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21195 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21201 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21202 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21392 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21405 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21455 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21463 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21479 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21513 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21531 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21532 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21539 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21545 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21557 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21562 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21577 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21596 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21617 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21667 | 10 | — | 0290-3d-plot-1.js |
| labText | 21678 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21681 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21682 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21693 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21708 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21713 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21732 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21747 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21776 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21778 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21780 | 1 | — | 0290-3d-plot-1.js |
| digits | 21782 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21792 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21796 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21803 | 29 | — | 0290-3d-plot-1.js |
| digText | 21833 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21842 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21844 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21846 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21850 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21862 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21942 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21951 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21967 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21974 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22149 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22176 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22205 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22226 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22238 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22251 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22264 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22322 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22325 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22354 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22432 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22463 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22504 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22549 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22556 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22562 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22571 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22576 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22582 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22583 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22584 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22588 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22589 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22590 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22598 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22650 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22674 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22731 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22761 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22794 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22818 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22825 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22884 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22891 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23102 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23121 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23164 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23167 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23168 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23170 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23174 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23180 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23295 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23344 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23364 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23499 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23512 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23569 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23690 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23855 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23898 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24099 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24120 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24122 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24133 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24152 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24183 | 1 | — | 0310-3d-plot-3.js |
| pp | 24185 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24188 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24195 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24205 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24212 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24250 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24290 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24298 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24305 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24335 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24337 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24344 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24361 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24375 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24450 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24565 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24635 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24664 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24717 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24742 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24801 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24813 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25065 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25069 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25856 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25869 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25890 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25921 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26141 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26142 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26144 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26153 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26154 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26158 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26166 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26167 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26173 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26184 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26185 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26198 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26231 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26245 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26265 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26288 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26312 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26332 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26349 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26354 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26360 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26374 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26375 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26400 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26426 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26440 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26464 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26477 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26504 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27048 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27054 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27058 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27059 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27060 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27066 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27085 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27143 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27147 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27153 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27161 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27174 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27379 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27436 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27439 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27442 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27443 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27444 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27470 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27477 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27489 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27498 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27518 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27541 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27547 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27551 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27570 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27608 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27652 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27686 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27688 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27689 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27695 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27697 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27709 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27722 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27734 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27745 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27764 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27777 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27799 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27806 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27818 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27823 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27868 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27896 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27911 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27959 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28207 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28232 | 14 | — | 0380-user-definitions.js |
| noteNames | 28247 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28266 | 8 | — | 0380-user-definitions.js |
| noArgument | 28275 | 1 | — | 0380-user-definitions.js |
| savedForm | 28277 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28282 | 30 | — | 0380-user-definitions.js |
| renameDef | 28316 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28327 | 5 | — | 0380-user-definitions.js |
| defsNow | 28377 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28383 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28399 | 1 | — | 0380-user-definitions.js |
| openDefs | 28400 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28555 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28563 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28582 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28617 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28628 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28629 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28641 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28648 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28657 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28661 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28709 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28721 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28742 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28754 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28767 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28780 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28781 | 31 | — | 0400-history-search-selection.js |
| selKey | 28817 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28818 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28842 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28867 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28875 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28904 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28911 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28925 | 15 | — | 0400-history-search-selection.js |
| putSum | 28941 | 35 | — | 0400-history-search-selection.js |
| selMore | 28976 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29014 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29019 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29031 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29032 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29048 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29057 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29094 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29108 | 7 | — | 0410-memory-keys.js |
| showMemory | 29115 | 12 | — | 0410-memory-keys.js |
| memOp | 29133 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29153 | 1 | — | 0410-memory-keys.js |
| memRecall | 29162 | 3 | — | 0410-memory-keys.js |
| memAdd | 29167 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29241 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29246 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29261 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29279 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29294 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29311 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29316 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29333 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29343 | 5 | — | 0420-what-is-new.js |
| CARDS | 29350 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29361 | 5 | — | 0420-what-is-new.js |
| closeNews | 29368 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29369 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29413 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29436 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29437 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29440 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29451 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29453 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29481 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29487 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29495 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29500 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29509 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29559 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29561 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29577 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29587 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29597 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29605 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29607 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29628 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29650 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29668 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29677 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29694 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29697 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29703 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29712 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29722 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29733 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29758 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29762 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29769 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29790 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29791 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29805 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29811 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29817 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29832 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29936 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29943 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29971 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29977 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29986 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29993 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30000 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30006 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30011 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30016 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30017 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30018 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30027 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30032 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30043 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30050 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30074 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30077 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30091 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30092 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30101 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30132 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30142 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30147 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30150 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30153 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30157 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30168 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30187 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30428 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30445 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30447 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30455 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30459 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30466 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30475 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30482 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30489 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30512 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30513 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30517 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30529 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30543 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30605 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30638 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30725 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30742 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30747 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30753 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30791 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30793 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30795 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30798 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30805 | 1 | — | 0440-everyday-calculations.js |
| grown | 30808 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30810 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30890 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30892 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30932 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30939 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30941 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30942 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30944 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30944 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30946 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30948 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30951 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30955 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30955 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30957 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30958 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30963 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30976 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30980 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30981 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30985 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31044 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31056 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31066 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31164 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31238 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31289 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31366 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31410 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31420 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31482 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31489 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31491 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31511 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31512 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31513 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31515 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31518 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31519 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31565 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31580 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31584 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31590 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31596 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31643 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31659 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31661 | 5 | — | 0460-statistics-1.js |
| statNum | 31667 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31682 | 5 | — | 0460-statistics-1.js |
| statVal | 31691 | 4 | — | 0460-statistics-1.js |
| statPlain | 31703 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31714 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31726 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31738 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31751 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31758 | 4 | — | 0460-statistics-1.js |
| statMedian | 31768 | 1 | — | 0460-statistics-1.js |
| statSum | 31772 | 5 | — | 0460-statistics-1.js |
| statDevs | 31779 | 4 | — | 0460-statistics-1.js |
| statOne | 31784 | 17 | — | 0460-statistics-1.js |
| allSame | 31804 | 1 | — | 0460-statistics-1.js |
| statLine | 31807 | 17 | — | 0460-statistics-1.js |
| statR2 | 31827 | 9 | — | 0460-statistics-1.js |
| statModels | 31837 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31962 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31976 | 1 | — | 0460-statistics-1.js |
| notePut | 31977 | 1 | — | 0460-statistics-1.js |
| noteSum | 31978 | 1 | — | 0460-statistics-1.js |
| cellPut | 31981 | 1 | — | 0460-statistics-1.js |
| cellSum | 31982 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31983 | 21 | — | 0460-statistics-1.js |
| slipKey | 32032 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32034 | 155 | — | 0460-statistics-1.js |
| importDecode | 32206 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32224 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32245 | 7 | — | 0460-statistics-1.js |
| importParse | 32253 | 33 | — | 0460-statistics-1.js |
| importFailText | 32286 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32300 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32315 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32391 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32415 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32421 | 2 | — | 0460-statistics-1.js |
| noteWord | 32425 | 1 | — | 0460-statistics-1.js |
| noteUses | 32427 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32441 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33154 | 9 | — | 0470-statistics-2.js |
| DISTS | 33164 | 7 | — | 0470-statistics-2.js |
| distCheck | 33173 | 7 | — | 0470-statistics-2.js |
| distPdf | 33181 | 14 | — | 0470-statistics-2.js |
| distMoments | 33216 | 7 | — | 0470-statistics-2.js |
| distRange | 33223 | 8 | — | 0470-statistics-2.js |
| distExpr | 33237 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33252 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33272 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33315 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33343 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33359 | 8 | — | 0470-statistics-2.js |
| tickNum | 33367 | 1 | — | 0470-statistics-2.js |
| binStep | 33371 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33382 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33384 | 1 | — | 0470-statistics-2.js |
| statsNow | 33390 | 1 | — | 0470-statistics-2.js |
| statsWith | 33397 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33409 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33432 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33446 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34202 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34208 | 5 | — | 0470-statistics-2.js |
| unitKind | 34226 | 1 | — | 0470-statistics-2.js |
| convUnits | 34229 | 1 | — | 0470-statistics-2.js |
| unitShort | 34231 | 1 | — | 0470-statistics-2.js |
| unitName | 34233 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34235 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34236 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34238 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34240 | 4 | — | 0470-statistics-2.js |
| plainText | 34250 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34252 | 6 | — | 0470-statistics-2.js |
| currencySign | 34259 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34266 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34272 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34274 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34277 | 1 | — | 0470-statistics-2.js |
| unitParts | 34279 | 13 | — | 0470-statistics-2.js |
| unitWords | 34293 | 1 | — | 0470-statistics-2.js |
| unitFind | 34295 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34317 | 33 | — | 0470-statistics-2.js |
| openConverter | 34352 | 5 | — | 0470-statistics-2.js |
| convertPane | 34364 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34371 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34835 | 7 | — | 0480-tools-1.js |
| toolTexts | 34847 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34860 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34869 | 4 | — | 0480-tools-1.js |
| toolMoment | 34878 | 1 | — | 0480-tools-1.js |
| toolCopy | 34879 | 1 | — | 0480-tools-1.js |
| toolKeep | 34880 | 1 | — | 0480-tools-1.js |
| toolMemo | 34882 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34883 | 1 | — | 0480-tools-1.js |
| itApi | 34884 | 8 | — | 0480-tools-1.js |
| loadCAD | 34893 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34899 | 4 | — | 0480-tools-1.js |
| cadApi | 34903 | 12 | — | 0480-tools-1.js |
| openCAD | 34915 | 4 | — | 0480-tools-1.js |
| pickCad | 34921 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34946 | 8 | — | 0480-tools-1.js |
| cadArrived | 34954 | 26 | — | 0480-tools-1.js |
| loadAR | 34981 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34984 | 4 | — | 0480-tools-1.js |
| arApi | 34990 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34997 | 3 | — | 0480-tools-1.js |
| loadTech | 35003 | 4 | — | 0480-tools-1.js |
| jsonOf | 35007 | 1 | — | 0480-tools-1.js |
| techApi | 35008 | 23 | — | 0480-tools-1.js |
| openTech | 35031 | 3 | — | 0480-tools-1.js |
| openToolLine | 35035 | 1 | — | 0480-tools-1.js |
| itKindOf | 35040 | 17 | — | 0480-tools-1.js |
| itWork | 35057 | 4 | — | 0480-tools-1.js |
| itPreview | 35062 | 8 | — | 0480-tools-1.js |
| itCommit | 35071 | 13 | — | 0480-tools-1.js |
| updateItBand | 35087 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35103 | 3 | — | 0480-tools-1.js |
| useTool | 35106 | 12 | — | 0480-tools-1.js |
| toolRow | 35118 | 5 | — | 0480-tools-1.js |
| openTools | 35124 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35194 | 2 | — | 0480-tools-1.js |
| PV | 35197 | 23 | — | 0480-tools-1.js |
| PHYS | 35222 | 146 | — | 0480-tools-1.js |
| typedSig | 35370 | 8 | — | 0480-tools-1.js |
| sigRound | 35382 | 17 | — | 0480-tools-1.js |
| unitShow | 35400 | 1 | — | 0480-tools-1.js |
| supNum | 35401 | 1 | — | 0480-tools-1.js |
| unitDim | 35404 | 8 | — | 0480-tools-1.js |
| closedExpr | 35415 | 1 | — | 0480-tools-1.js |
| physValue | 35416 | 16 | — | 0480-tools-1.js |
| physParse | 35433 | 6 | — | 0480-tools-1.js |
| physAsk | 35452 | 1 | — | 0480-tools-1.js |
| physGate | 35454 | 25 | — | 0480-tools-1.js |
| physSolve | 35479 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35531 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35728 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35729 | 1 | — | 0480-tools-1.js |
| prRng | 35732 | 5 | — | 0480-tools-1.js |
| prGcd | 35737 | 1 | — | 0480-tools-1.js |
| prQ | 35738 | 1 | — | 0480-tools-1.js |
| prQtext | 35739 | 1 | — | 0480-tools-1.js |
| prPoly | 35742 | 9 | — | 0480-tools-1.js |
| prMake | 35752 | 75 | — | 0480-tools-1.js |
| prSteps | 35828 | 1 | — | 0480-tools-1.js |
| prAsk | 35829 | 6 | — | 0480-tools-1.js |
| prAnswer | 35836 | 8 | — | 0480-tools-1.js |
| prParts | 35845 | 7 | — | 0480-tools-1.js |
| prJudge | 35853 | 23 | — | 0480-tools-1.js |
| prHint | 35877 | 11 | — | 0480-tools-1.js |
| prRedo | 35888 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35889 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35890 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35894 | 2 | — | 0480-tools-1.js |
| prIsIT | 35896 | 1 | — | 0480-tools-1.js |
| prSub | 35897 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35898 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35899 | 76 | — | 0480-tools-1.js |
| prAskIT | 35975 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36001 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36013 | 18 | — | 0480-tools-1.js |
| prHintIT | 36032 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36060 | 32 | — | 0480-tools-1.js |
| itGoName | 36208 | 6 | — | 0490-tools-2.js |
| itGo | 36214 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36219 | 23 | — | 0490-tools-2.js |
| openITIndex | 36242 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36256 | 13 | — | 0490-tools-2.js |
| prPrint | 36269 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36279 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36389 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36473 | 1 | — | 0490-tools-2.js |
| cardOf | 36482 | 1 | — | 0490-tools-2.js |
| levelName | 36483 | 1 | — | 0490-tools-2.js |
| openLearn | 36484 | 31 | — | 0490-tools-2.js |
| cardGraph | 36516 | 37 | — | 0490-tools-2.js |
| cardExample | 36557 | 18 | — | 0490-tools-2.js |
| cardSection | 36575 | 1 | — | 0490-tools-2.js |
| symLearned | 36592 | 1 | — | 0490-tools-2.js |
| symDictInto | 36593 | 25 | — | 0490-tools-2.js |
| symExample | 36622 | 7 | — | 0490-tools-2.js |
| symSlider | 36630 | 28 | — | 0490-tools-2.js |
| openSymCard | 36659 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36686 | 33 | — | 0490-tools-2.js |
| openCard | 36720 | 35 | — | 0490-tools-2.js |
| autoArgs | 36756 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36757 | 27 | — | 0490-tools-2.js |
| keyWhere | 36788 | 8 | — | 0490-tools-2.js |
| howShown | 36796 | 1 | — | 0490-tools-2.js |
| howGo | 36797 | 1 | — | 0490-tools-2.js |
| howRow | 36798 | 9 | — | 0490-tools-2.js |
| cardForLine | 36808 | 24 | — | 0490-tools-2.js |
| cardKeys | 36833 | 1 | — | 0490-tools-2.js |
| cardHow | 36838 | 7 | — | 0490-tools-2.js |
| lsE | 36846 | 1 | — | 0490-tools-2.js |
| lsS | 36847 | 1 | — | 0490-tools-2.js |
| ownText | 36849 | 1 | — | 0490-tools-2.js |
| lessonFill | 36860 | 10 | — | 0490-tools-2.js |
| prHow | 36872 | 1 | — | 0490-tools-2.js |
| unitSheet | 36875 | 10 | — | 0490-tools-2.js |
| newestLine | 36888 | 1 | — | 0490-tools-2.js |
| openToolId | 36889 | 1 | — | 0490-tools-2.js |
| open3dTry | 36891 | 7 | — | 0490-tools-2.js |
| needLine | 36898 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36899 | 36 | — | 0490-tools-2.js |
| openAppCard | 36935 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36954 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36959 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36967 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36977 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37011 | 8 | — | 0500-lists.js |
| openLists | 37019 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37043 | 2 | — | 0510-result-actions.js |
| copyActs | 37045 | 1 | — | 0510-result-actions.js |
| valueSheet | 37046 | 6 | — | 0510-result-actions.js |
| resultSheet | 37060 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37073 | 7 | — | 0510-result-actions.js |
| keepResult | 37088 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37098 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37279 | 24 | — | 0520-settings.js |
| openSettings | 37303 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37512 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37554 | 1 | — | 0520-settings.js |
| updateChips | 37555 | 12 | — | 0520-settings.js |
| fitBar | 37575 | 6 | — | 0520-settings.js |
| fitEntry | 37600 | 33 | — | 0520-settings.js |
| fieldInSight | 37635 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37645 | 10 | — | 0520-settings.js |
| precisionOther | 37656 | 6 | — | 0520-settings.js |
| cycle | 37662 | 7 | — | 0520-settings.js |
| quickNow | 37673 | 1 | — | 0520-settings.js |
| quickSheet | 37674 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37696 | 6 | — | 0520-settings.js |
| saveSettings | 37707 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37725 | 5 | — | 0530-about.js |
| shareApp | 37731 | 6 | — | 0530-about.js |
| sendFeedback | 37739 | 9 | — | 0530-about.js |
| openAbout | 37748 | 53 | — | 0530-about.js |
| loadLicenses | 37802 | 10 | — | 0530-about.js |
| openLicenses | 37812 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37841 | 1 | — | 0540-pro.js |
| proPrompt | 37847 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37884 | 5 | — | 0540-pro.js |
| openTerms | 37892 | 1 | — | 0540-pro.js |
| cautionLine | 37898 | 4 | — | 0540-pro.js |
| joinSentences | 37903 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37908 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37920 | 1 | — | 0540-pro.js |
| PRO_LINE | 37922 | 24 | — | 0540-pro.js |
| PRO_INFO | 37947 | 32 | — | 0540-pro.js |
| proFeatures | 37983 | 7 | — | 0540-pro.js |
| proIco | 38013 | 6 | — | 0540-pro.js |
| freeFeatures | 38020 | 6 | — | 0540-pro.js |
| openPro | 38026 | 7 | — | 0540-pro.js |
| proStrip | 38037 | 18 | — | 0540-pro.js |
| fillPro | 38055 | 78 | — | 0540-pro.js |
| buyPro | 38133 | 4 | — | 0540-pro.js |
| restorePro | 38137 | 5 | — | 0540-pro.js |
| proChanged | 38143 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38159 | 30 | — | 0550-export.js |
| plainNumber | 38194 | 4 | — | 0550-export.js |
| clearHistImport | 38206 | 4 | histImport | 0550-export.js |
| importHistory | 38210 | 6 | histImport | 0550-export.js |
| csvContext | 38231 | 6 | — | 0550-export.js |
| readContext | 38237 | 13 | — | 0550-export.js |
| mapSnapshot | 38250 | 1 | — | 0550-export.js |
| fitFormOk | 38255 | 1 | — | 0550-export.js |
| histArith | 38256 | 1 | — | 0550-export.js |
| histValueOk | 38257 | 1 | — | 0550-export.js |
| saysExact | 38260 | 1 | — | 0550-export.js |
| keptValueOk | 38261 | 1 | — | 0550-export.js |
| histDec | 38269 | 1 | — | 0550-export.js |
| histStale | 38280 | 1 | — | 0550-export.js |
| histOwn | 38282 | 1 | — | 0550-export.js |
| histKindCell | 38283 | 1 | — | 0550-export.js |
| histValueCell | 38291 | 1 | — | 0550-export.js |
| histSolFits | 38294 | 9 | — | 0550-export.js |
| histValueFits | 38306 | 21 | — | 0550-export.js |
| histToolFromFile | 38331 | 15 | — | 0550-export.js |
| exprForm | 38350 | 1 | — | 0550-export.js |
| histKeyExpr | 38351 | 1 | — | 0550-export.js |
| histFromComma | 38353 | 7 | — | 0550-export.js |
| histFromFile | 38364 | 6 | — | 0550-export.js |
| histExprFromFile | 38373 | 4 | — | 0550-export.js |
| histMinute | 38379 | 1 | — | 0550-export.js |
| histFileSame | 38392 | 23 | — | 0550-export.js |
| histAnswerKey | 38418 | 6 | — | 0550-export.js |
| histSameLine | 38427 | 2 | — | 0550-export.js |
| renumberRead | 38433 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38448 | 6 | — | 0550-export.js |
| parseHistoryFile | 38455 | 102 | — | 0550-export.js |
| histCsvKey | 38582 | 1 | — | 0550-export.js |
| readHistoryFile | 38591 | 85 | histPinned | 0550-export.js |
| historyFileText | 38680 | 1 | — | 0550-export.js |
| exportHistory | 38683 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38707 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38712 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38720 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38730 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38736 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38745 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38763 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38793 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38816 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38828 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38839 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38880 | 7 | — | 0570-back-pause.js |
| resetKeys | 38891 | 5 | — | 0570-back-pause.js |
| resetSheet | 38896 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38921 | 12 | — | 0570-back-pause.js |
| undoReady | 38935 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38939 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38941 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38944 | 7 | — | 0570-back-pause.js |
| resetAll | 38951 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38981 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38990 | 23 | — | 0570-back-pause.js |
| defsOf | 39013 | 1 | — | 0570-back-pause.js |
| namesGone | 39015 | 10 | — | 0570-back-pause.js |
| putBackLater | 39028 | 7 | — | 0570-back-pause.js |
| lostSheet | 39037 | 10 | — | 0570-back-pause.js |
| resetUndo | 39047 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39108 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39117 | 4 | — | 0570-back-pause.js |
| plainObj | 39121 | 1 | — | 0570-back-pause.js |
| keptInner | 39123 | 1 | — | 0570-back-pause.js |
| nameOk | 39125 | 1 | — | 0570-back-pause.js |
| textOk | 39126 | 1 | — | 0570-back-pause.js |
| defVarOk | 39127 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39128 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39131 | 2 | — | 0570-back-pause.js |
| backupValue | 39134 | 57 | — | 0570-back-pause.js |
| backupCheck | 39194 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39243 | 4 | — | 0570-back-pause.js |
| utf8Size | 39268 | 10 | — | 0570-back-pause.js |
| megabytes | 39278 | 1 | — | 0570-back-pause.js |
| groupedInt | 39279 | 1 | — | 0570-back-pause.js |
| backupOver | 39281 | 35 | — | 0570-back-pause.js |
| backupData | 39317 | 24 | — | 0570-back-pause.js |
| backupExport | 39341 | 31 | — | 0570-back-pause.js |
| backupSaved | 39373 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39387 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39405 | 13 | — | 0570-back-pause.js |
| backupArrived | 39419 | 7 | — | 0570-back-pause.js |
| backupSheet | 39427 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39457 | 1 | — | 0570-back-pause.js |
| defineEach | 39459 | 13 | — | 0570-back-pause.js |
| backupApply | 39472 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39523 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39524 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39557 | 3 | — | 0580-boot.js |
| activeSkin | 39560 | 1 | — | 0580-boot.js |
| skinFace | 39562 | 6 | — | 0580-boot.js |
| openSettingAt | 39569 | 8 | — | 0580-boot.js |
| openThemes | 39578 | 5 | — | 0580-boot.js |
| closeSkinTip | 39588 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39589 | 21 | skinTip | 0580-boot.js |
| tellBars | 39613 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39623 | 7 | — | 0580-boot.js |
| addKeyHint | 39631 | 4 | — | 0580-boot.js |
| syncKeyHints | 39635 | 6 | — | 0580-boot.js |
| fitKeyHints | 39643 | 13 | — | 0580-boot.js |
| applyTheme | 39657 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39688 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39713 | 18 | — | 0580-boot.js |
| chooseLanguage | 39734 | 5 | — | 0580-boot.js |
| langAutoLabel | 39740 | 5 | — | 0580-boot.js |
| langAutoNote | 39745 | 1 | — | 0580-boot.js |
| setLanguage | 39746 | 27 | — | 0580-boot.js |
| laterScript | 39802 | 23 | — | 0580-boot.js |
| holdTaps | 39827 | 18 | — | 0580-boot.js |
| readKatex | 39846 | 19 | — | 0580-boot.js |
| wordsMoved | 39869 | 7 | — | 0580-boot.js |
| afterStart | 39876 | 1 | — | 0580-boot.js |
| boot | 39877 | 38 | — | 0580-boot.js |
| startEngine | 39917 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39919 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39966 | 7 | — | 0580-boot.js |
