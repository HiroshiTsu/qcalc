# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,905、ページの関数の一番上の関数 1,777、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24523 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32608 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31619 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25940 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5673 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24267 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33500 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27389 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29422 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14606 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36343 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17969 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26599 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23352 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9614 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20658 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34638 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22345 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21430 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18192 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23144 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12047 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31217 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27761 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18756 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34335 | 146 | tools | 0480-tools-1.js |
| revShells | 17448 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17712 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4996 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15310 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12216 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1850 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2845 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29659 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1672 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11356 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1857 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2350 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27942 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8730 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2812 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28055 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31491 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1854 | 57 | 2 | keepLine, releaseKept |
| histSel | 1832 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1859 | 8 | 2 | liveCell, liveCellOff |
| page | 2141 | 7 | 2 | setPage, settingsChanged |
| sugData | 13358 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1834 | 5 | 2 | memAdd, memOp |
| backupTip | 38532 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1832 | 4 | 2 | closeNews, showNews |
| fromBand | 1860 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5602 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5602 | 3 | 2 | commit, commitWork |
| skinTip | 38597 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1832 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1859 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1930 | 2 | 2 | autoFold, foldKeys |
| refitT | 841 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 922 | 1 | 2 | openSettings, saveSettings |
| livePending | 1858 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5602 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12705 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13358 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37235 | 1 | 2 | clearHistImport, importHistory |
| S | 890 | 81 | 1 | openSettings |
| NF | 954 | 46 | 1 | applyNumFmt |
| commaMode | 954 | 30 | 1 | applyNumFmt |
| engineReady | 3558 | 11 | 1 | startEngine |
| ansNos | 1690 | 10 | 1 | setAnsNos |
| PRO | 1233 | 6 | 1 | proChanged |
| keysFolded | 2394 | 6 | 1 | foldKeys |
| rpnKeys | 2305 | 5 | 1 | buildKeypad |
| dualKeys | 2350 | 5 | 1 | applyDualKeys |
| histTouching | 1873 | 4 | 1 | histTouchEnd |
| digitsSeen | 28844 | 4 | 1 | digitsMark |
| histReveal | 1863 | 3 | 1 | revealHistLine |
| pinch | 1990 | 3 | 1 | bindPinch |
| engineName | 36749 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1858 | 2 | 1 | showPreview |
| progEl | 2522 | 2 | 1 | progBand |
| rpnEl | 2722 | 2 | 1 | rpnPaint |
| previewTimer | 3558 | 2 | 1 | exprChanged |
| busyTimer | 5602 | 2 | 1 | commitWork |
| flashTimer | 5967 | 2 | 1 | flashRecorded |
| iRad | 15716 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 583 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 819 | 1 | — | 0040-settings.js |
| clampText | 820 | 1 | — | 0040-settings.js |
| textFactor | 821 | 1 | — | 0040-settings.js |
| textScale | 822 | 1 | — | 0040-settings.js |
| histScale | 823 | 1 | — | 0040-settings.js |
| wrapMode | 831 | 1 | — | 0040-settings.js |
| wrapChars | 832 | 1 | — | 0040-settings.js |
| applyWrap | 833 | 5 | — | 0040-settings.js |
| applyTextSize | 842 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 858 | 5 | refitT | 0040-settings.js |
| setTextFactor | 865 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 936 | 4 | — | 0050-number-format.js |
| localeFormat | 943 | 11 | — | 0050-number-format.js |
| groupLike | 961 | 14 | — | 0050-number-format.js |
| applyNumFmt | 976 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1008 | 14 | — | 0050-number-format.js |
| isDigit | 1022 | 1 | — | 0050-number-format.js |
| ungroupDots | 1028 | 5 | — | 0050-number-format.js |
| unApart | 1036 | 1 | — | 0050-number-format.js |
| toInternal | 1037 | 12 | — | 0050-number-format.js |
| basedPoint | 1050 | 1 | — | 0050-number-format.js |
| toDisplay | 1055 | 1 | — | 0050-number-format.js |
| answerDisplay | 1057 | 1 | — | 0050-number-format.js |
| withSigns | 1058 | 7 | — | 0050-number-format.js |
| displayed | 1065 | 8 | — | 0050-number-format.js |
| mathSource | 1090 | 13 | — | 0050-number-format.js |
| commaMath | 1104 | 17 | — | 0050-number-format.js |
| decSign | 1122 | 1 | — | 0050-number-format.js |
| digitSpaces | 1134 | 27 | — | 0050-number-format.js |
| groupedRun | 1164 | 11 | — | 0050-number-format.js |
| barsProblem | 1178 | 5 | — | 0050-number-format.js |
| formatProblem | 1184 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1234 | 8 | — | 0060-pro.js |
| proOffered | 1242 | 1 | — | 0060-pro.js |
| hasPro | 1243 | 1 | — | 0060-pro.js |
| proGate | 1314 | 6 | — | 0060-pro.js |
| maxPrecision | 1320 | 1 | — | 0060-pro.js |
| try3dLeft | 1330 | 4 | — | 0060-pro.js |
| can3d | 1334 | 1 | — | 0060-pro.js |
| may3d | 1336 | 1 | — | 0060-pro.js |
| open3dOk | 1338 | 6 | — | 0060-pro.js |
| startTry3d | 1344 | 6 | — | 0060-pro.js |
| endTry3d | 1351 | 7 | — | 0060-pro.js |
| showTry3d | 1358 | 1 | — | 0060-pro.js |
| trycadLeft | 1363 | 1 | — | 0060-pro.js |
| trycadMark | 1367 | 1 | — | 0060-pro.js |
| trycadWasOn | 1368 | 1 | — | 0060-pro.js |
| cadOk | 1369 | 12 | — | 0060-pro.js |
| endTrycad | 1381 | 6 | — | 0060-pro.js |
| left3d | 1389 | 6 | — | 0060-pro.js |
| reviewApi | 1419 | 4 | — | 0060-pro.js |
| reviewRec | 1423 | 1 | — | 0060-pro.js |
| installTime | 1431 | 6 | — | 0060-pro.js |
| reviewWhy | 1438 | 22 | — | 0060-pro.js |
| reviewMoment | 1461 | 6 | — | 0060-pro.js |
| askReview | 1467 | 6 | — | 0060-pro.js |
| reviewNote | 1473 | 1 | — | 0060-pro.js |
| noteUse | 1479 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1484 | 9 | — | 0060-pro.js |
| reviewDone | 1494 | 7 | — | 0060-pro.js |
| decimalsOnly | 1508 | 1 | — | 0060-pro.js |
| withFraction | 1510 | 1 | — | 0060-pro.js |
| optsFor | 1511 | 4 | — | 0060-pro.js |
| addNotes | 1518 | 4 | — | 0060-pro.js |
| exactBeside | 1525 | 4 | — | 0060-pro.js |
| plainerForms | 1529 | 18 | — | 0060-pro.js |
| engineOpts | 1547 | 7 | — | 0060-pro.js |
| timeLimit | 1577 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1595 | 14 | — | 0070-history.js |
| histLineCheck | 1637 | 16 | — | 0070-history.js |
| validAnsNo | 1653 | 1 | — | 0070-history.js |
| histNoOf | 1671 | 1 | — | 0070-history.js |
| numberLines | 1674 | 6 | histNo | 0070-history.js |
| ansSkip | 1689 | 1 | — | 0070-history.js |
| setAnsNos | 1698 | 4 | ansNos | 0070-history.js |
| ansOf | 1704 | 13 | — | 0070-history.js |
| ansFollowHistory | 1719 | 9 | — | 0070-history.js |
| ansOfNow | 1729 | 7 | — | 0070-history.js |
| keepAsAns | 1738 | 15 | — | 0070-history.js |
| ansAgain | 1753 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1776 | 6 | — | 0070-history.js |
| ansNowAt | 1783 | 6 | — | 0070-history.js |
| toAsk | 1804 | 1 | — | 0070-history.js |
| askUses | 1805 | 16 | — | 0070-history.js |
| saveHistoryNow | 1822 | 1 | — | 0070-history.js |
| trimHistory | 1825 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1884 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1890 | 1 | — | 0080-elements-1.js |
| histUser | 1891 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1892 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1918 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1933 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1944 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1966 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1972 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1991 | 1 | — | 0080-elements-1.js |
| pinchApply | 1994 | 9 | — | 0080-elements-1.js |
| freezeLong | 2007 | 9 | — | 0080-elements-1.js |
| thawLong | 2016 | 1 | — | 0080-elements-1.js |
| bindPinch | 2017 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2127 | 1 | — | 0080-elements-1.js |
| makeKey | 2166 | 46 | — | 0080-elements-1.js |
| bindPress | 2215 | 25 | — | 0080-elements-1.js |
| openVarPop | 2243 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2255 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2261 | 1 | — | 0080-elements-1.js |
| symPage | 2265 | 23 | — | 0080-elements-1.js |
| symFields | 2289 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2306 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2352 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2375 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2376 | 12 | — | 0080-elements-1.js |
| foldKeys | 2395 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2411 | 35 | — | 0080-elements-1.js |
| setPage | 2446 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2459 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2472 | 9 | — | 0080-elements-1.js |
| progOn | 2492 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2493 | 4 | — | 0080-elements-1.js |
| progType | 2498 | 7 | — | 0080-elements-1.js |
| progInt | 2506 | 5 | — | 0080-elements-1.js |
| progParts | 2511 | 11 | — | 0080-elements-1.js |
| progBand | 2523 | 10 | progEl | 0080-elements-1.js |
| progSave | 2533 | 1 | — | 0080-elements-1.js |
| rpnClean | 2549 | 10 | — | 0080-elements-1.js |
| rpnItem | 2560 | 8 | — | 0080-elements-1.js |
| rpnLine | 2569 | 1 | — | 0080-elements-1.js |
| rpnFill | 2571 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2578 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2585 | 1 | — | 0080-elements-1.js |
| rpnSave | 2587 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2588 | 1 | — | 0080-elements-1.js |
| rpnKey | 2592 | 7 | — | 0080-elements-1.js |
| rpnArg | 2602 | 14 | — | 0080-elements-1.js |
| rpnWork | 2619 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2629 | 1 | — | 0080-elements-1.js |
| rpnTake | 2630 | 16 | — | 0080-elements-1.js |
| rpnOp | 2646 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2671 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2682 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2693 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2699 | 7 | — | 0080-elements-1.js |
| rpnShown | 2710 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2723 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2752 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2755 | 6 | — | 0080-elements-1.js |
| progRefresh | 2762 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2767 | 37 | — | 0080-elements-1.js |
| offerUndo | 2813 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2818 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2836 | 6 | — | 0080-elements-1.js |
| nfOpts | 2846 | 1 | — | 0080-elements-1.js |
| tgt | 2850 | 1 | — | 0080-elements-1.js |
| boxed | 2850 | 1 | — | 0080-elements-1.js |
| targetChanged | 2853 | 1 | — | 0080-elements-1.js |
| boxSelected | 2855 | 1 | — | 0080-elements-1.js |
| insert | 2858 | 34 | — | 0080-elements-1.js |
| naturalKey | 2897 | 17 | — | 0080-elements-1.js |
| naturalMove | 2916 | 11 | — | 0080-elements-1.js |
| mlOn | 2935 | 1 | — | 0080-elements-1.js |
| mlSetup | 2946 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2977 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2979 | 1 | — | 0080-elements-1.js |
| mlFromField | 2983 | 22 | — | 0080-elements-1.js |
| mlPlain | 3005 | 5 | — | 0080-elements-1.js |
| mlChanged | 3012 | 9 | — | 0080-elements-1.js |
| mlText | 3021 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3022 | 2 | — | 0080-elements-1.js |
| mlWords | 3025 | 5 | — | 0080-elements-1.js |
| mlInsert | 3031 | 14 | — | 0080-elements-1.js |
| mlAction | 3046 | 8 | — | 0080-elements-1.js |
| action | 3054 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3144 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3263 | 14 | — | 0080-elements-1.js |
| autosize | 3277 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3299 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3306 | 15 | — | 0080-elements-1.js |
| revealX | 3321 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3344 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3379 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3380 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3416 | 1 | — | 0086-key-modes.js |
| kmParen | 3418 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3424 | 5 | — | 0086-key-modes.js |
| kmBuild | 3429 | 12 | — | 0086-key-modes.js |
| kmTitle | 3441 | 1 | — | 0086-key-modes.js |
| kmChoose | 3442 | 5 | — | 0086-key-modes.js |
| kmSet | 3447 | 4 | — | 0086-key-modes.js |
| kmSync | 3452 | 22 | — | 0086-key-modes.js |
| kmLeave | 3475 | 1 | — | 0086-key-modes.js |
| focusExpr | 3476 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3490 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3509 | 9 | — | 0090-elements-2.js |
| givenExpr | 3525 | 23 | — | 0090-elements-2.js |
| normalizeField | 3548 | 7 | — | 0090-elements-2.js |
| noteField | 3565 | 9 | — | 0090-elements-2.js |
| stepField | 3574 | 13 | — | 0090-elements-2.js |
| syncTyping | 3589 | 1 | — | 0090-elements-2.js |
| exprChanged | 3590 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3611 | 1 | — | 0090-elements-2.js |
| asRead | 3612 | 1 | — | 0090-elements-2.js |
| treeProblem | 3614 | 23 | — | 0090-elements-2.js |
| isOpen | 3638 | 1 | — | 0090-elements-2.js |
| updateMathView | 3642 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3675 | 9 | — | 0090-elements-2.js |
| mathMarks | 3687 | 9 | — | 0090-elements-2.js |
| naturalSource | 3700 | 8 | — | 0090-elements-2.js |
| revealAt | 3708 | 10 | — | 0090-elements-2.js |
| revealIn | 3719 | 5 | — | 0090-elements-2.js |
| inputNotes | 3769 | 72 | — | 0090-elements-2.js |
| withNotes | 3843 | 10 | — | 0090-elements-2.js |
| previewFor | 3855 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3880 | 9 | — | 0090-elements-2.js |
| previewRefs | 3892 | 9 | — | 0090-elements-2.js |
| runPreview | 3901 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3939 | 17 | — | 0090-elements-2.js |
| resultOf | 3958 | 1 | — | 0090-elements-2.js |
| shownText | 3959 | 6 | — | 0090-elements-2.js |
| displayResult | 3965 | 7 | — | 0090-elements-2.js |
| copyResultText | 3974 | 5 | — | 0090-elements-2.js |
| latexOf | 3982 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4016 | 20 | — | 0090-elements-2.js |
| ungroupText | 4038 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4044 | 4 | — | 0090-elements-2.js |
| resultText | 4048 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4059 | 40 | — | 0090-elements-2.js |
| supText | 4112 | 1 | — | 0090-elements-2.js |
| topApprox | 4114 | 13 | — | 0090-elements-2.js |
| answerWords | 4130 | 6 | — | 0090-elements-2.js |
| resultLines | 4137 | 7 | — | 0090-elements-2.js |
| hasUnits | 4145 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4151 | 7 | — | 0090-elements-2.js |
| numberNodes | 4161 | 41 | — | 0090-elements-2.js |
| plainInto | 4203 | 14 | — | 0090-elements-2.js |
| groupText | 4223 | 14 | — | 0090-elements-2.js |
| mathWords | 4241 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4305 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4336 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4373 | 7 | — | 0090-elements-2.js |
| showResult | 4380 | 20 | — | 0090-elements-2.js |
| showReply | 4400 | 1 | — | 0090-elements-2.js |
| fitLines | 4403 | 33 | — | 0090-elements-2.js |
| isMathWord | 4439 | 1 | — | 0090-elements-2.js |
| mathResult | 4442 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4653 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4654 | 6 | — | 0090-elements-2.js |
| argName | 4740 | 8 | — | 0090-elements-2.js |
| argNames | 4748 | 1 | — | 0090-elements-2.js |
| kindText | 4749 | 7 | — | 0090-elements-2.js |
| localMessage | 4758 | 16 | — | 0090-elements-2.js |
| sayable | 4782 | 1 | — | 0090-elements-2.js |
| POLE | 4783 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4784 | 1 | — | 0090-elements-2.js |
| typedCall | 4786 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4790 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4801 | 1 | — | 0100-giac-1.js |
| casKind | 4805 | 4 | — | 0100-giac-1.js |
| lateReply | 4809 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4811 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4824 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4825 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4835 | 7 | — | 0100-giac-1.js |
| casHint | 4843 | 13 | — | 0100-giac-1.js |
| casLoad | 4859 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4863 | 9 | — | 0100-giac-1.js |
| casFailText | 4874 | 1 | — | 0100-giac-1.js |
| casPlain | 4881 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4882 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4887 | 6 | — | 0100-giac-1.js |
| casChecks | 4896 | 1 | — | 0100-giac-1.js |
| casSame | 4897 | 1 | — | 0100-giac-1.js |
| casClose | 4897 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4898 | 1 | — | 0100-giac-1.js |
| casCheck | 4898 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4905 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4935 | 21 | — | 0100-giac-1.js |
| casAngled | 4961 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4967 | 16 | — | 0100-giac-1.js |
| casSigned | 4986 | 9 | — | 0100-giac-1.js |
| casTry | 4996 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5144 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5167 | 64 | — | 0100-giac-1.js |
| whyNone | 5232 | 6 | — | 0100-giac-1.js |
| topArgs | 5239 | 10 | — | 0100-giac-1.js |
| orderNote | 5251 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5254 | 1 | — | 0100-giac-1.js |
| engineForm | 5255 | 1 | — | 0100-giac-1.js |
| exactAgain | 5266 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5277 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5315 | 15 | — | 0100-giac-1.js |
| quantityName | 5330 | 1 | — | 0100-giac-1.js |
| dimText | 5332 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5344 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5354 | 11 | — | 0100-giac-1.js |
| targetOf | 5365 | 17 | — | 0100-giac-1.js |
| dimSum | 5383 | 1 | — | 0100-giac-1.js |
| powersOf | 5384 | 1 | — | 0100-giac-1.js |
| sourceOf | 5386 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5405 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5406 | 1 | — | 0100-giac-1.js |
| otherKind | 5407 | 1 | — | 0100-giac-1.js |
| nearKind | 5410 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5455 | 25 | — | 0100-giac-1.js |
| showPreview | 5488 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5500 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5501 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5502 | 36 | — | 0100-giac-1.js |
| inchHint | 5541 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5555 | 1 | — | 0100-giac-1.js |
| symbolNote | 5558 | 21 | — | 0100-giac-1.js |
| inNote | 5580 | 4 | — | 0100-giac-1.js |
| inchNote | 5584 | 10 | — | 0100-giac-1.js |
| cutMessage | 5595 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5617 | 1 | — | 0100-giac-1.js |
| fieldStep | 5618 | 1 | — | 0100-giac-1.js |
| later | 5619 | 1 | — | 0100-giac-1.js |
| waits | 5620 | 1 | — | 0100-giac-1.js |
| commit | 5641 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5660 | 7 | — | 0100-giac-1.js |
| exactCame | 5670 | 3 | — | 0100-giac-1.js |
| commitWork | 5673 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5959 | 1 | — | 0100-giac-1.js |
| keptStale | 5960 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5964 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5968 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5978 | 12 | — | 0100-giac-1.js |
| keepLine | 5990 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6031 | 20 | — | 0100-giac-1.js |
| releaseKept | 6053 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6085 | 1 | — | 0100-giac-1.js |
| keptCut | 6092 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6143 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6168 | 13 | defCount | 0100-giac-1.js |
| saveArgs | 6199 | 16 | — | 0100-giac-1.js |
| definitionMade | 6215 | 27 | — | 0100-giac-1.js |
| setInput | 6242 | 12 | — | 0100-giac-1.js |
| hasAns | 6260 | 1 | — | 0110-giac-2.js |
| ansResolved | 6261 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6282 | 7 | — | 0110-giac-2.js |
| announce | 6314 | 7 | — | 0110-giac-2.js |
| formBoxes | 6347 | 1 | — | 0110-giac-2.js |
| cfRow | 6349 | 1 | — | 0110-giac-2.js |
| cfCol | 6350 | 1 | — | 0110-giac-2.js |
| cfOp | 6351 | 1 | — | 0110-giac-2.js |
| cfBig | 6352 | 1 | — | 0110-giac-2.js |
| cfT | 6353 | 1 | — | 0110-giac-2.js |
| cfLbl | 6354 | 1 | — | 0110-giac-2.js |
| textWidth | 6454 | 1 | — | 0110-giac-2.js |
| cfTeX | 6456 | 1 | — | 0110-giac-2.js |
| renderTeX | 6457 | 4 | — | 0110-giac-2.js |
| scanBox | 6465 | 11 | — | 0110-giac-2.js |
| boxText | 6477 | 5 | — | 0110-giac-2.js |
| asUnknown | 6485 | 5 | — | 0110-giac-2.js |
| formUnknown | 6493 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6495 | 9 | — | 0110-giac-2.js |
| formVar | 6505 | 5 | — | 0110-giac-2.js |
| formValue | 6510 | 10 | — | 0110-giac-2.js |
| eqNames | 6521 | 4 | — | 0110-giac-2.js |
| countEq | 6525 | 1 | — | 0110-giac-2.js |
| formProblems | 6527 | 36 | — | 0110-giac-2.js |
| formMissing | 6564 | 9 | — | 0110-giac-2.js |
| openForm | 6574 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6697 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6759 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6783 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6833 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6837 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6872 | 7 | — | 0110-giac-2.js |
| showCellPos | 6879 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6884 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6913 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6923 | 1 | — | 0110-giac-2.js |
| buildEquations | 6924 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6958 | 2 | — | 0110-giac-2.js |
| removeEquation | 6960 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6971 | 6 | — | 0110-giac-2.js |
| eqSide | 6978 | 5 | — | 0110-giac-2.js |
| solveExpr | 6983 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6997 | 4 | — | 0110-giac-2.js |
| closeForm | 7001 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7013 | 4 | — | 0110-giac-2.js |
| focusBox | 7020 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7029 | 11 | — | 0110-giac-2.js |
| formEnter | 7043 | 17 | — | 0110-giac-2.js |
| formChanged | 7060 | 68 | — | 0110-giac-2.js |
| revealResult | 7132 | 14 | — | 0110-giac-2.js |
| formInsert | 7147 | 17 | — | 0110-giac-2.js |
| formCalculate | 7164 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7197 | 8 | — | 0110-giac-2.js |
| formRestore | 7205 | 8 | — | 0110-giac-2.js |
| formRemember | 7214 | 19 | — | 0110-giac-2.js |
| keepDraft | 7236 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7241 | 5 | — | 0110-giac-2.js |
| formStep | 7247 | 14 | — | 0110-giac-2.js |
| formClear | 7261 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7272 | 23 | — | 0110-giac-2.js |
| matrixCells | 7296 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7306 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7319 | 8 | — | 0110-giac-2.js |
| tableIn | 7336 | 18 | — | 0110-giac-2.js |
| splitRow | 7354 | 1 | — | 0110-giac-2.js |
| pasteValue | 7361 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7369 | 10 | — | 0110-giac-2.js |
| pastedValues | 7380 | 7 | — | 0110-giac-2.js |
| pastedCells | 7388 | 8 | — | 0110-giac-2.js |
| pasteText | 7398 | 6 | — | 0110-giac-2.js |
| clipApi | 7407 | 1 | — | 0110-giac-2.js |
| clipShow | 7410 | 4 | — | 0110-giac-2.js |
| clipLook | 7414 | 8 | — | 0110-giac-2.js |
| clipPaste | 7422 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7435 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7504 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7513 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7542 | 27 | — | 0110-giac-2.js |
| parseBlock | 7570 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7584 | 21 | — | 0110-giac-2.js |
| formPaste | 7605 | 28 | — | 0110-giac-2.js |
| splitTop | 7635 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7646 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7689 | 9 | — | 0110-giac-2.js |
| hasX | 7704 | 1 | — | 0110-giac-2.js |
| r6 | 7705 | 1 | — | 0110-giac-2.js |
| eqVars | 7706 | 4 | — | 0110-giac-2.js |
| formGraphable | 7710 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7730 | 12 | — | 0110-giac-2.js |
| around | 7742 | 1 | — | 0110-giac-2.js |
| pairText | 7743 | 1 | — | 0110-giac-2.js |
| formGraph | 7744 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7828 | 11 | — | 0120-giac-3.js |
| plotSystem | 7840 | 15 | — | 0120-giac-3.js |
| matrixRows | 7866 | 15 | — | 0120-giac-3.js |
| graphRoute | 7881 | 39 | — | 0120-giac-3.js |
| graphOf | 7920 | 23 | — | 0120-giac-3.js |
| graphLabel | 7944 | 2 | — | 0120-giac-3.js |
| plottable | 7951 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7960 | 1 | — | 0120-giac-3.js |
| beforeClose | 7962 | 4 | — | 0120-giac-3.js |
| selectBox | 7968 | 17 | — | 0120-giac-3.js |
| firstPart | 7987 | 1 | — | 0120-giac-3.js |
| referenceParts | 8001 | 1 | — | 0120-giac-3.js |
| referenceText | 8002 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8003 | 1 | — | 0120-giac-3.js |
| lineRefs | 8005 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8006 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8033 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8055 | 1 | — | 0120-giac-3.js |
| refsPut | 8057 | 22 | — | 0120-giac-3.js |
| putAns | 8085 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8096 | 1 | — | 0120-giac-3.js |
| isOwnName | 8107 | 1 | — | 0120-giac-3.js |
| ansApart | 8108 | 1 | — | 0120-giac-3.js |
| ansFixed | 8109 | 12 | — | 0120-giac-3.js |
| ansNot | 8121 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8135 | 1 | — | 0120-giac-3.js |
| hasConstant | 8168 | 4 | — | 0120-giac-3.js |
| rowValue | 8173 | 9 | — | 0120-giac-3.js |
| insertText | 8186 | 1 | — | 0120-giac-3.js |
| wrapValue | 8187 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8190 | 7 | — | 0120-giac-3.js |
| roundHowText | 8198 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8204 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8210 | 1 | — | 0120-giac-3.js |
| sureZeros | 8215 | 5 | — | 0120-giac-3.js |
| farFrom | 8221 | 8 | — | 0120-giac-3.js |
| halfUlp | 8230 | 1 | — | 0120-giac-3.js |
| keptValue | 8238 | 10 | — | 0120-giac-3.js |
| applyUnc | 8250 | 1 | — | 0120-giac-3.js |
| settlePM | 8255 | 1 | — | 0120-giac-3.js |
| settleUnc | 8260 | 23 | — | 0120-giac-3.js |
| pmRight | 8300 | 1 | — | 0120-giac-3.js |
| lossKind | 8301 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8316 | 1 | — | 0120-giac-3.js |
| lossFound | 8320 | 18 | — | 0120-giac-3.js |
| settleLoss | 8340 | 35 | — | 0120-giac-3.js |
| lossPreview | 8377 | 6 | — | 0120-giac-3.js |
| decParts | 8385 | 1 | — | 0120-giac-3.js |
| sigDigits | 8387 | 1 | — | 0120-giac-3.js |
| roundSig | 8389 | 1 | — | 0120-giac-3.js |
| decAgree | 8391 | 1 | — | 0120-giac-3.js |
| curPrecision | 8393 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8397 | 1 | — | 0120-giac-3.js |
| ansBack | 8413 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8431 | 1 | — | 0120-giac-3.js |
| bigGet | 8437 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8440 | 1 | — | 0120-giac-3.js |
| bigTried | 8441 | 1 | — | 0120-giac-3.js |
| hpGet | 8442 | 1 | — | 0120-giac-3.js |
| selUnc | 8446 | 5 | — | 0120-giac-3.js |
| lineUsable | 8452 | 1 | — | 0120-giac-3.js |
| refApprox | 8454 | 7 | — | 0120-giac-3.js |
| refineRefs | 8465 | 36 | — | 0120-giac-3.js |
| askExact | 8511 | 8 | — | 0120-giac-3.js |
| askValue | 8519 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8529 | 23 | — | 0120-giac-3.js |
| knowSure | 8554 | 26 | — | 0120-giac-3.js |
| sureRefs | 8581 | 6 | — | 0120-giac-3.js |
| lineAgain | 8592 | 1 | — | 0120-giac-3.js |
| ungrouped | 8593 | 1 | — | 0120-giac-3.js |
| bigExact | 8594 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8635 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8647 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8653 | 4 | — | 0120-giac-3.js |
| insertResult | 8658 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8697 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8706 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8708 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8714 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8715 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8723 | 1 | — | 0120-giac-3.js |
| renderHistory | 8731 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8770 | 4 | — | 0120-giac-3.js |
| drawOlder | 8774 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8789 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8793 | 12 | — | 0120-giac-3.js |
| historyItem | 8806 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8869 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8895 | 16 | — | 0120-giac-3.js |
| oneItems | 8918 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8919 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8920 | 11 | — | 0120-giac-3.js |
| oneLines | 8931 | 14 | — | 0120-giac-3.js |
| edgeFade | 8947 | 6 | — | 0120-giac-3.js |
| fadeSel | 8957 | 1 | — | 0120-giac-3.js |
| fadesIn | 8958 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8971 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8983 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9014 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9066 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9067 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9075 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9110 | 1 | — | 0120-giac-3.js |
| historyMenu | 9111 | 93 | — | 0120-giac-3.js |
| functionOfX | 9207 | 8 | — | 0120-giac-3.js |
| outerParens | 9216 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9235 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9294 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9304 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9314 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9327 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9332 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9344 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9346 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9359 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9362 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9382 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9388 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9389 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9396 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9426 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9427 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9431 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9449 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9567 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9614 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9805 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9867 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9902 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9923 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11037 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11051 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11054 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11060 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11061 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11078 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11082 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11083 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11095 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11105 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11167 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11207 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11340 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11382 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11389 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11390 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11402 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11403 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11404 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11405 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11411 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11437 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11451 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11458 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11474 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11542 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11584 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11593 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11602 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11611 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11621 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11637 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11645 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11651 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11667 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11672 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11684 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11685 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11687 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11690 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11696 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11709 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11710 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11712 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11719 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11737 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11748 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11753 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11767 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11783 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11790 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11798 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11799 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11848 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11850 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11897 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11915 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11923 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11944 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11945 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11958 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11974 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12008 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12022 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12029 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12030 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12042 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12047 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12208 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12218 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12236 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12245 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12266 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12272 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12293 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12299 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12309 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12324 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12356 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12361 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12400 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12430 | 4 | — | 0150-a-line-of-the.js |
| layers | 12434 | 17 | — | 0150-a-line-of-the.js |
| panel | 12453 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12498 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12573 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12581 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12598 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12649 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12679 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12706 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12711 | 14 | — | 0160-examples.js |
| runStarter | 12725 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12735 | 1 | — | 0160-examples.js |
| useExample | 12877 | 4 | — | 0160-examples.js |
| openExamples | 12881 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12917 | 8 | — | 0170-catalogs.js |
| readCatalog | 12925 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12979 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12987 | 7 | — | 0170-catalogs.js |
| catName | 13035 | 1 | — | 0170-catalogs.js |
| openCatalog | 13197 | 68 | — | 0170-catalogs.js |
| localName | 13270 | 8 | — | 0170-catalogs.js |
| catalogRow | 13278 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13318 | 6 | — | 0170-catalogs.js |
| argSep | 13326 | 1 | — | 0170-catalogs.js |
| syntaxText | 13327 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13338 | 4 | — | 0170-catalogs.js |
| useItem | 13342 | 5 | — | 0170-catalogs.js |
| unitText | 13385 | 5 | — | 0170-catalogs.js |
| loadSugData | 13390 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13397 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13425 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13441 | 15 | — | 0170-catalogs.js |
| unitsIn | 13458 | 14 | — | 0170-catalogs.js |
| unitNote | 13472 | 1 | — | 0170-catalogs.js |
| conversionChips | 13500 | 13 | — | 0170-catalogs.js |
| nameChips | 13515 | 40 | — | 0170-catalogs.js |
| unitCategory | 13556 | 4 | — | 0170-catalogs.js |
| showSuggest | 13560 | 11 | — | 0170-catalogs.js |
| applySuggest | 13572 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13599 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13641 | 62 | — | 0170-catalogs.js |
| argContext | 13709 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13727 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13764 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13796 | 1 | — | 0180-plot.js |
| topParts | 13798 | 12 | — | 0180-plot.js |
| topEquals | 13811 | 9 | — | 0180-plot.js |
| polarText | 13821 | 1 | — | 0180-plot.js |
| lineItems | 13823 | 28 | — | 0180-plot.js |
| equal2dKey | 13855 | 1 | — | 0180-plot.js |
| equal2dFor | 13856 | 9 | — | 0180-plot.js |
| plotItems | 13865 | 7 | — | 0180-plot.js |
| itemDefines | 13875 | 1 | — | 0180-plot.js |
| boxKind | 13890 | 1 | — | 0180-plot.js |
| tRange | 13892 | 1 | — | 0180-plot.js |
| sampleCurve | 13894 | 28 | — | 0180-plot.js |
| marchCells | 13924 | 48 | — | 0180-plot.js |
| gridAxis | 13972 | 1 | — | 0180-plot.js |
| computeImplicit | 13974 | 50 | — | 0180-plot.js |
| implicitWindow | 14025 | 8 | — | 0180-plot.js |
| shownExpr | 14036 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14048 | 1 | — | 0190-sliders.js |
| fkLetters | 14051 | 4 | — | 0190-sliders.js |
| sliderLetters | 14055 | 10 | — | 0190-sliders.js |
| withSliders | 14066 | 4 | — | 0190-sliders.js |
| sliderOf | 14073 | 9 | — | 0190-sliders.js |
| sliderSet | 14082 | 5 | — | 0190-sliders.js |
| sliderValues | 14087 | 5 | — | 0190-sliders.js |
| sliderShown | 14092 | 1 | — | 0190-sliders.js |
| sliderBox | 14095 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14223 | 22 | — | 0190-sliders.js |
| sliderGif | 14247 | 39 | — | 0190-sliders.js |
| frameWithBand | 14287 | 12 | — | 0190-sliders.js |
| closedCurve | 14301 | 6 | — | 0190-sliders.js |
| selfCrossings | 14313 | 35 | — | 0190-sliders.js |
| crossesItself | 14348 | 40 | — | 0190-sliders.js |
| polarCover | 14397 | 42 | — | 0190-sliders.js |
| overlapShare | 14439 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14479 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14510 | 1 | — | 0190-sliders.js |
| curveValue | 14511 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14532 | 23 | — | 0190-sliders.js |
| computeCurves | 14555 | 12 | — | 0190-sliders.js |
| curvesBox | 14568 | 8 | — | 0190-sliders.js |
| drawCurves | 14576 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14596 | 10 | — | 0190-sliders.js |
| openPlot | 14606 | 213 | — | 0190-sliders.js |
| openPlotWith | 14827 | 30 | — | 0190-sliders.js |
| askEngine | 14862 | 4 | — | 0190-sliders.js |
| askNumber | 14871 | 4 | — | 0190-sliders.js |
| askText | 14877 | 1 | — | 0190-sliders.js |
| withoutC | 14881 | 8 | — | 0190-sliders.js |
| applyPending | 14890 | 45 | — | 0190-sliders.js |
| compute | 14935 | 98 | — | 0190-sliders.js |
| autoView | 15033 | 50 | — | 0190-sliders.js |
| ctlRoom | 15084 | 4 | — | 0190-sliders.js |
| withoutRoom | 15089 | 5 | — | 0190-sliders.js |
| gifRoom | 15095 | 5 | — | 0190-sliders.js |
| niceStep | 15100 | 6 | — | 0190-sliders.js |
| fmt | 15107 | 7 | — | 0190-sliders.js |
| gridValues | 15116 | 8 | — | 0190-sliders.js |
| viewOk | 15125 | 4 | — | 0190-sliders.js |
| draw | 15129 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15240 | 27 | — | 0190-sliders.js |
| shortValue | 15269 | 10 | — | 0190-sliders.js |
| zoom | 15279 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15310 | 134 | — | 0190-sliders.js |
| showPoint | 15444 | 22 | — | 0190-sliders.js |
| setItems | 15467 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15499 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15547 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15548 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15553 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15569 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15573 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15574 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15589 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15618 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15628 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15653 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15720 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15722 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15726 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15737 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15748 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15758 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15784 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15802 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15826 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15838 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15847 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15850 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15852 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15860 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15880 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15903 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15911 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15913 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15927 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15953 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15955 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15961 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15976 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15984 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15986 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16006 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16029 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16035 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16042 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16064 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16095 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16101 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16111 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16143 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16163 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16165 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16175 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16193 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16201 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16208 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16225 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16237 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16250 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16252 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16257 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16263 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16264 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16266 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16267 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16274 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16284 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16292 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16344 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16349 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16357 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16372 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16404 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16473 | 65 | — | 0230-area.js |
| syncAreaBox | 16539 | 8 | — | 0230-area.js |
| setAreaOpen | 16549 | 11 | — | 0230-area.js |
| revToggled | 16562 | 11 | — | 0230-area.js |
| revFailed | 16581 | 6 | — | 0230-area.js |
| revLit | 16587 | 1 | — | 0230-area.js |
| revTo3d | 16588 | 25 | — | 0230-area.js |
| revHint | 16615 | 13 | — | 0230-area.js |
| revReady | 16630 | 7 | — | 0230-area.js |
| buildShapes | 16641 | 27 | — | 0230-area.js |
| buildShapes2d | 16668 | 1 | — | 0230-area.js |
| drawShape2d | 16671 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16683 | 23 | — | 0230-area.js |
| areaG | 16706 | 1 | — | 0230-area.js |
| areaTyped | 16710 | 1 | — | 0230-area.js |
| areaPairChanged | 16711 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16783 | 16 | — | 0230-area.js |
| findCrossings | 16803 | 44 | — | 0230-area.js |
| crossingsOver | 16850 | 12 | — | 0230-area.js |
| niceNumber | 16864 | 14 | — | 0230-area.js |
| short | 16878 | 1 | — | 0230-area.js |
| splitRoots | 16880 | 8 | — | 0230-area.js |
| computeArea | 16891 | 12 | — | 0230-area.js |
| areaNotDrawn | 16904 | 10 | — | 0230-area.js |
| areaKey | 16915 | 4 | — | 0230-area.js |
| showAreaMode | 16919 | 7 | — | 0230-area.js |
| setAreaMode | 16926 | 11 | — | 0230-area.js |
| revealArea | 16938 | 9 | — | 0230-area.js |
| computeAreaOnly | 16948 | 95 | — | 0230-area.js |
| seriesY | 17045 | 11 | — | 0230-area.js |
| drawArea | 17056 | 88 | — | 0230-area.js |
| fmtK | 17145 | 5 | — | 0230-area.js |
| revState | 17151 | 4 | — | 0230-area.js |
| revUndoable | 17155 | 12 | — | 0230-area.js |
| revRestore | 17167 | 7 | — | 0230-area.js |
| revOpen | 17175 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17194 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17195 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17197 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17202 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17214 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17217 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17230 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17245 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17294 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17301 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17308 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17319 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17342 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17363 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17377 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17387 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17391 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17446 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17448 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17594 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17621 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17712 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17858 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17890 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17903 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17919 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17920 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17922 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17934 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17947 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17954 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17958 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17969 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18175 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18192 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18358 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18376 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18379 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18403 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18423 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18430 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18455 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18468 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18534 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18647 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18682 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18695 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18725 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18747 | 1 | — | 0260-volume.js |
| shapeTo3d | 18749 | 7 | — | 0260-volume.js |
| buildVolume3d | 18756 | 146 | — | 0260-volume.js |
| volumeAuto | 18904 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18916 | 7 | — | 0260-volume.js |
| drawSphere | 18925 | 26 | — | 0260-volume.js |
| clearVolume | 18952 | 8 | — | 0260-volume.js |
| setVolumeShade | 18962 | 15 | — | 0260-volume.js |
| solidNow | 18985 | 7 | — | 0260-volume.js |
| showSolidValues | 18992 | 17 | — | 0260-volume.js |
| solidRefresh | 19010 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19015 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19022 | 30 | — | 0260-volume.js |
| volumeSetup | 19053 | 10 | — | 0260-volume.js |
| realRegion | 19073 | 10 | — | 0260-volume.js |
| findRealRegion | 19083 | 58 | — | 0260-volume.js |
| signChanges | 19142 | 9 | — | 0260-volume.js |
| polar | 19151 | 1 | — | 0260-volume.js |
| regionExpr | 19154 | 6 | — | 0260-volume.js |
| regionNumeric | 19162 | 10 | — | 0260-volume.js |
| regionDigits | 19173 | 1 | — | 0260-volume.js |
| regionExact | 19179 | 1 | — | 0260-volume.js |
| regionIntegral | 19182 | 8 | — | 0260-volume.js |
| aboutValue | 19191 | 1 | — | 0260-volume.js |
| computeVolume | 19194 | 32 | — | 0260-volume.js |
| encOffer | 19229 | 9 | — | 0260-volume.js |
| computeSurface | 19240 | 71 | — | 0260-volume.js |
| encD | 19334 | 1 | — | 0260-volume.js |
| encGrid | 19336 | 5 | — | 0260-volume.js |
| encParts | 19342 | 22 | — | 0260-volume.js |
| encEdge | 19366 | 14 | — | 0260-volume.js |
| nearSimples | 19381 | 12 | — | 0260-volume.js |
| nearSimple | 19393 | 1 | — | 0260-volume.js |
| shiftSq | 19395 | 1 | — | 0260-volume.js |
| encValues | 19397 | 1 | — | 0260-volume.js |
| encRound | 19399 | 39 | — | 0260-volume.js |
| encRect | 19440 | 33 | — | 0260-volume.js |
| encSum | 19475 | 28 | — | 0260-volume.js |
| encNumeric | 19505 | 6 | — | 0260-volume.js |
| encText | 19512 | 12 | — | 0260-volume.js |
| encExpr | 19526 | 13 | — | 0260-volume.js |
| encIntegral | 19541 | 20 | — | 0260-volume.js |
| encRegion | 19564 | 34 | — | 0260-volume.js |
| computeEnclosed | 19599 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19689 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19690 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19703 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19715 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19736 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19738 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19838 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19911 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19928 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19928 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19930 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19938 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19953 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19961 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19967 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20002 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20012 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20024 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20108 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20114 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20123 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20202 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20204 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20213 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20238 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20269 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20335 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20355 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20368 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20379 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20380 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20386 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20444 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20445 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20445 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20446 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20447 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20448 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20449 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20486 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20500 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20501 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20507 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20531 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20540 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20575 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20582 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20585 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20592 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20610 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20617 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20645 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20652 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20657 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20658 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20848 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20861 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20911 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20919 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20935 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20969 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20987 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20988 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20995 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21001 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21013 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21018 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21033 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21052 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21073 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21123 | 10 | — | 0290-3d-plot-1.js |
| labText | 21134 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21137 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21138 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21149 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21164 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21169 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21188 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21203 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21232 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21234 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21236 | 1 | — | 0290-3d-plot-1.js |
| digits | 21238 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21248 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21252 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21259 | 29 | — | 0290-3d-plot-1.js |
| digText | 21289 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21298 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21300 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21302 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21306 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21318 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21398 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21407 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21423 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21430 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21603 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21630 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21659 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21680 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21692 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21705 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21718 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21776 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21779 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21808 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21886 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21917 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21958 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22003 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22010 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22016 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22025 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22030 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22036 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22037 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22038 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22042 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22043 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22044 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22052 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22104 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22128 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22185 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22215 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22248 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22272 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22279 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22338 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22345 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22556 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22575 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22618 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22621 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22622 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22624 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22628 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22634 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22749 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22798 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22818 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22953 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22966 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23023 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23144 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23309 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23352 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23553 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23574 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23576 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23587 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23606 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23637 | 1 | — | 0310-3d-plot-3.js |
| pp | 23639 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23642 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23649 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23659 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23666 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23704 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23744 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23752 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23759 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23789 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23791 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23798 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23815 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23829 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23904 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24019 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24089 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24118 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24171 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24196 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24255 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24267 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24519 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24523 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25310 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25323 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25344 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25375 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25595 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25596 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25598 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25607 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25608 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25610 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25613 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25614 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25620 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25631 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25632 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25645 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25678 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25692 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25712 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25735 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25759 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25779 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25796 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25801 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25807 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25821 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25822 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25839 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25865 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25876 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25900 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25913 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25940 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26483 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26489 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26491 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26510 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26568 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26572 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26578 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26586 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26599 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26804 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26866 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26869 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26872 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26873 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26874 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26900 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26907 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26919 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26928 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26948 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26971 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26977 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26981 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27000 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27038 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27082 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27116 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27118 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27119 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27125 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27127 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27139 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27152 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27164 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27175 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27194 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27207 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27229 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27236 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27248 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27253 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27298 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27326 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27341 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27389 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27612 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27637 | 14 | — | 0380-user-definitions.js |
| noteNames | 27652 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27671 | 8 | — | 0380-user-definitions.js |
| noArgument | 27680 | 1 | — | 0380-user-definitions.js |
| savedForm | 27682 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27687 | 30 | — | 0380-user-definitions.js |
| renameDef | 27721 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27732 | 5 | — | 0380-user-definitions.js |
| defsNow | 27738 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27744 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27760 | 1 | — | 0380-user-definitions.js |
| openDefs | 27761 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27916 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27924 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27943 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27971 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27981 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27982 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27991 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28002 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28012 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28056 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28077 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28089 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28102 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28115 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28116 | 28 | — | 0400-history-search-selection.js |
| selKey | 28149 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28150 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28174 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28199 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28207 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28236 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28244 | 12 | — | 0400-history-search-selection.js |
| selMore | 28256 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28329 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28334 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28346 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28347 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28363 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28372 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28402 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28416 | 7 | — | 0410-memory-keys.js |
| showMemory | 28423 | 10 | — | 0410-memory-keys.js |
| memOp | 28439 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28458 | 1 | — | 0410-memory-keys.js |
| memRecall | 28467 | 3 | — | 0410-memory-keys.js |
| memAdd | 28472 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28542 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28548 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28565 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28570 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28587 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28597 | 5 | — | 0420-what-is-new.js |
| CARDS | 28604 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28612 | 5 | — | 0420-what-is-new.js |
| closeNews | 28619 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28620 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28664 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28687 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28688 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28691 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28702 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28704 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28733 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28743 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28748 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28757 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28807 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28809 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28825 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28835 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28845 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28853 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28855 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28876 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28898 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28916 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28925 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28942 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28945 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28951 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28960 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28970 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28981 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29006 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29010 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29017 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29038 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29039 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29053 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29059 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29065 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29080 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29184 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29191 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29219 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29225 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29234 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29241 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29248 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29250 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29256 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29261 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29266 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29267 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29268 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29277 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29282 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29293 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29300 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29324 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29327 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29344 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29375 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29382 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29385 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29388 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29392 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29403 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29422 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29644 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29662 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29664 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29672 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29676 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29683 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29692 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29699 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29706 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29734 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29735 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29739 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29751 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29765 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29827 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29860 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29947 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29960 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29997 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29999 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30001 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30004 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30011 | 1 | — | 0440-everyday-calculations.js |
| grown | 30014 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30016 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30095 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30097 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30136 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30143 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30145 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30146 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30148 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30148 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30150 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30152 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30155 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30159 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30159 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30161 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30162 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30163 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30165 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30167 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30180 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30184 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30185 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30189 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30248 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30258 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30268 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30366 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30440 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30489 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30566 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30610 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30620 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30680 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30687 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30689 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30709 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30710 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30711 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30713 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30716 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30717 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30763 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30778 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30782 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30788 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30794 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30841 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30857 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30859 | 5 | — | 0460-statistics-1.js |
| statNum | 30865 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30880 | 5 | — | 0460-statistics-1.js |
| statVal | 30889 | 4 | — | 0460-statistics-1.js |
| statPlain | 30901 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30912 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30924 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30936 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30949 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30956 | 4 | — | 0460-statistics-1.js |
| statMedian | 30966 | 1 | — | 0460-statistics-1.js |
| statSum | 30970 | 5 | — | 0460-statistics-1.js |
| statOne | 30976 | 17 | — | 0460-statistics-1.js |
| allSame | 30996 | 1 | — | 0460-statistics-1.js |
| statLine | 30999 | 17 | — | 0460-statistics-1.js |
| statR2 | 31018 | 10 | — | 0460-statistics-1.js |
| statModels | 31029 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31149 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31163 | 1 | — | 0460-statistics-1.js |
| notePut | 31164 | 1 | — | 0460-statistics-1.js |
| noteSum | 31165 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31166 | 21 | — | 0460-statistics-1.js |
| slipKey | 31215 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31217 | 155 | — | 0460-statistics-1.js |
| importDecode | 31387 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31405 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31426 | 7 | — | 0460-statistics-1.js |
| importParse | 31434 | 33 | — | 0460-statistics-1.js |
| importFailText | 31467 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31478 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31493 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31569 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31593 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31599 | 2 | — | 0460-statistics-1.js |
| noteWord | 31603 | 1 | — | 0460-statistics-1.js |
| noteUses | 31605 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31619 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32313 | 9 | — | 0470-statistics-2.js |
| DISTS | 32323 | 7 | — | 0470-statistics-2.js |
| distCheck | 32332 | 7 | — | 0470-statistics-2.js |
| distPdf | 32340 | 14 | — | 0470-statistics-2.js |
| distMoments | 32375 | 7 | — | 0470-statistics-2.js |
| distRange | 32382 | 8 | — | 0470-statistics-2.js |
| distExpr | 32396 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32413 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32456 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32484 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32500 | 8 | — | 0470-statistics-2.js |
| tickNum | 32508 | 1 | — | 0470-statistics-2.js |
| binStep | 32512 | 10 | — | 0470-statistics-2.js |
| statPoly | 32523 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32544 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32546 | 1 | — | 0470-statistics-2.js |
| statsNow | 32552 | 1 | — | 0470-statistics-2.js |
| statsWith | 32559 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32571 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32594 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32608 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33358 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33362 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33363 | 1 | — | 0470-statistics-2.js |
| unitKind | 33374 | 1 | — | 0470-statistics-2.js |
| convUnits | 33377 | 1 | — | 0470-statistics-2.js |
| unitShort | 33379 | 1 | — | 0470-statistics-2.js |
| unitName | 33381 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33383 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33384 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33386 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33388 | 4 | — | 0470-statistics-2.js |
| plainText | 33398 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33400 | 6 | — | 0470-statistics-2.js |
| currencySign | 33407 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33412 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33414 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33417 | 1 | — | 0470-statistics-2.js |
| unitParts | 33419 | 12 | — | 0470-statistics-2.js |
| unitFind | 33432 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33446 | 33 | — | 0470-statistics-2.js |
| openConverter | 33481 | 5 | — | 0470-statistics-2.js |
| convertPane | 33493 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33500 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33954 | 1 | — | 0480-tools-1.js |
| toolMatches | 33955 | 6 | — | 0480-tools-1.js |
| toolTexts | 33966 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33979 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33988 | 4 | — | 0480-tools-1.js |
| toolMoment | 33997 | 1 | — | 0480-tools-1.js |
| toolCopy | 33998 | 1 | — | 0480-tools-1.js |
| toolKeep | 33999 | 1 | — | 0480-tools-1.js |
| toolMemo | 34001 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34002 | 1 | — | 0480-tools-1.js |
| itApi | 34003 | 8 | — | 0480-tools-1.js |
| loadCAD | 34012 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34018 | 4 | — | 0480-tools-1.js |
| cadApi | 34022 | 12 | — | 0480-tools-1.js |
| openCAD | 34034 | 4 | — | 0480-tools-1.js |
| pickCad | 34040 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34065 | 8 | — | 0480-tools-1.js |
| cadArrived | 34073 | 26 | — | 0480-tools-1.js |
| loadAR | 34100 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34103 | 4 | — | 0480-tools-1.js |
| arApi | 34109 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34116 | 3 | — | 0480-tools-1.js |
| loadTech | 34122 | 4 | — | 0480-tools-1.js |
| jsonOf | 34126 | 1 | — | 0480-tools-1.js |
| techApi | 34127 | 23 | — | 0480-tools-1.js |
| openTech | 34150 | 3 | — | 0480-tools-1.js |
| openToolLine | 34154 | 1 | — | 0480-tools-1.js |
| itKindOf | 34159 | 17 | — | 0480-tools-1.js |
| itWork | 34176 | 4 | — | 0480-tools-1.js |
| itPreview | 34181 | 8 | — | 0480-tools-1.js |
| itCommit | 34190 | 13 | — | 0480-tools-1.js |
| updateItBand | 34206 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34222 | 3 | — | 0480-tools-1.js |
| useTool | 34225 | 11 | — | 0480-tools-1.js |
| toolRow | 34236 | 5 | — | 0480-tools-1.js |
| openTools | 34241 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34307 | 2 | — | 0480-tools-1.js |
| PV | 34310 | 23 | — | 0480-tools-1.js |
| PHYS | 34335 | 146 | — | 0480-tools-1.js |
| sigDigits | 34482 | 8 | — | 0480-tools-1.js |
| sigRound | 34494 | 16 | — | 0480-tools-1.js |
| unitShow | 34511 | 1 | — | 0480-tools-1.js |
| supNum | 34512 | 1 | — | 0480-tools-1.js |
| unitDim | 34515 | 8 | — | 0480-tools-1.js |
| closedExpr | 34526 | 1 | — | 0480-tools-1.js |
| physValue | 34527 | 16 | — | 0480-tools-1.js |
| physParse | 34544 | 6 | — | 0480-tools-1.js |
| physAsk | 34563 | 1 | — | 0480-tools-1.js |
| physGate | 34565 | 21 | — | 0480-tools-1.js |
| physSolve | 34586 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34638 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34835 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34836 | 1 | — | 0480-tools-1.js |
| prRng | 34839 | 5 | — | 0480-tools-1.js |
| prGcd | 34844 | 1 | — | 0480-tools-1.js |
| prQ | 34845 | 1 | — | 0480-tools-1.js |
| prQtext | 34846 | 1 | — | 0480-tools-1.js |
| prPoly | 34849 | 9 | — | 0480-tools-1.js |
| prMake | 34859 | 75 | — | 0480-tools-1.js |
| prSteps | 34935 | 1 | — | 0480-tools-1.js |
| prAsk | 34936 | 6 | — | 0480-tools-1.js |
| prAnswer | 34943 | 8 | — | 0480-tools-1.js |
| prParts | 34952 | 7 | — | 0480-tools-1.js |
| prJudge | 34960 | 23 | — | 0480-tools-1.js |
| prHint | 34984 | 11 | — | 0480-tools-1.js |
| prRedo | 34995 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34996 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34997 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35001 | 2 | — | 0480-tools-1.js |
| prIsIT | 35003 | 1 | — | 0480-tools-1.js |
| prSub | 35004 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35005 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35006 | 76 | — | 0480-tools-1.js |
| prAskIT | 35082 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35108 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35120 | 18 | — | 0480-tools-1.js |
| prHintIT | 35139 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35167 | 32 | — | 0480-tools-1.js |
| itGoName | 35315 | 6 | — | 0490-tools-2.js |
| itGo | 35321 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35326 | 23 | — | 0490-tools-2.js |
| openITIndex | 35349 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35363 | 13 | — | 0490-tools-2.js |
| prPrint | 35376 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35386 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35496 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35580 | 1 | — | 0490-tools-2.js |
| cardOf | 35589 | 1 | — | 0490-tools-2.js |
| levelName | 35590 | 1 | — | 0490-tools-2.js |
| openLearn | 35591 | 30 | — | 0490-tools-2.js |
| cardGraph | 35622 | 37 | — | 0490-tools-2.js |
| cardExample | 35663 | 18 | — | 0490-tools-2.js |
| cardSection | 35681 | 1 | — | 0490-tools-2.js |
| symLearned | 35698 | 1 | — | 0490-tools-2.js |
| symDictInto | 35699 | 25 | — | 0490-tools-2.js |
| symExample | 35728 | 7 | — | 0490-tools-2.js |
| symSlider | 35736 | 28 | — | 0490-tools-2.js |
| openSymCard | 35765 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35792 | 33 | — | 0490-tools-2.js |
| openCard | 35826 | 34 | — | 0490-tools-2.js |
| autoArgs | 35861 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35862 | 27 | — | 0490-tools-2.js |
| keyWhere | 35893 | 8 | — | 0490-tools-2.js |
| howShown | 35901 | 1 | — | 0490-tools-2.js |
| howGo | 35902 | 1 | — | 0490-tools-2.js |
| howRow | 35903 | 9 | — | 0490-tools-2.js |
| cardForLine | 35913 | 24 | — | 0490-tools-2.js |
| cardKeys | 35938 | 1 | — | 0490-tools-2.js |
| cardHow | 35943 | 7 | — | 0490-tools-2.js |
| lsE | 35951 | 1 | — | 0490-tools-2.js |
| lsS | 35952 | 1 | — | 0490-tools-2.js |
| ownText | 35954 | 1 | — | 0490-tools-2.js |
| lessonFill | 35965 | 10 | — | 0490-tools-2.js |
| prHow | 35977 | 1 | — | 0490-tools-2.js |
| unitSheet | 35980 | 10 | — | 0490-tools-2.js |
| newestLine | 35993 | 1 | — | 0490-tools-2.js |
| openToolId | 35994 | 1 | — | 0490-tools-2.js |
| open3dTry | 35995 | 7 | — | 0490-tools-2.js |
| needLine | 36002 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36003 | 36 | — | 0490-tools-2.js |
| openAppCard | 36039 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36058 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36063 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36071 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36083 | 8 | — | 0500-lists.js |
| openLists | 36091 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36115 | 2 | — | 0510-result-actions.js |
| copyActs | 36117 | 1 | — | 0510-result-actions.js |
| valueSheet | 36118 | 6 | — | 0510-result-actions.js |
| resultSheet | 36132 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36145 | 7 | — | 0510-result-actions.js |
| keepResult | 36160 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36170 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36343 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36551 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36594 | 1 | — | 0520-settings.js |
| updateChips | 36595 | 12 | — | 0520-settings.js |
| fitBar | 36615 | 6 | — | 0520-settings.js |
| fitEntry | 36640 | 27 | — | 0520-settings.js |
| fieldInSight | 36669 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36679 | 10 | — | 0520-settings.js |
| precisionOther | 36690 | 6 | — | 0520-settings.js |
| cycle | 36696 | 7 | — | 0520-settings.js |
| quickNow | 36707 | 1 | — | 0520-settings.js |
| quickSheet | 36708 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36730 | 6 | — | 0520-settings.js |
| saveSettings | 36741 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36759 | 5 | — | 0530-about.js |
| shareApp | 36765 | 6 | — | 0530-about.js |
| sendFeedback | 36773 | 9 | — | 0530-about.js |
| openAbout | 36782 | 51 | — | 0530-about.js |
| loadLicenses | 36834 | 10 | — | 0530-about.js |
| openLicenses | 36844 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36873 | 1 | — | 0540-pro.js |
| proPrompt | 36879 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36916 | 5 | — | 0540-pro.js |
| openTerms | 36924 | 1 | — | 0540-pro.js |
| cautionLine | 36930 | 4 | — | 0540-pro.js |
| joinSentences | 36935 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36940 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36952 | 1 | — | 0540-pro.js |
| PRO_LINE | 36954 | 24 | — | 0540-pro.js |
| PRO_INFO | 36979 | 32 | — | 0540-pro.js |
| proFeatures | 37015 | 7 | — | 0540-pro.js |
| proIco | 37045 | 6 | — | 0540-pro.js |
| freeFeatures | 37052 | 6 | — | 0540-pro.js |
| openPro | 37058 | 7 | — | 0540-pro.js |
| proStrip | 37069 | 18 | — | 0540-pro.js |
| fillPro | 37087 | 78 | — | 0540-pro.js |
| buyPro | 37165 | 4 | — | 0540-pro.js |
| restorePro | 37169 | 5 | — | 0540-pro.js |
| proChanged | 37175 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37191 | 30 | — | 0550-export.js |
| plainNumber | 37226 | 4 | — | 0550-export.js |
| clearHistImport | 37238 | 4 | histImport | 0550-export.js |
| importHistory | 37242 | 6 | histImport | 0550-export.js |
| csvContext | 37263 | 6 | — | 0550-export.js |
| readContext | 37269 | 13 | — | 0550-export.js |
| mapSnapshot | 37282 | 1 | — | 0550-export.js |
| fitFormOk | 37287 | 1 | — | 0550-export.js |
| histArith | 37288 | 1 | — | 0550-export.js |
| histValueOk | 37289 | 1 | — | 0550-export.js |
| saysExact | 37292 | 1 | — | 0550-export.js |
| keptValueOk | 37293 | 1 | — | 0550-export.js |
| histDec | 37301 | 1 | — | 0550-export.js |
| histKindCell | 37309 | 1 | — | 0550-export.js |
| histValueCell | 37317 | 1 | — | 0550-export.js |
| histSolFits | 37320 | 9 | — | 0550-export.js |
| histValueFits | 37332 | 21 | — | 0550-export.js |
| histToolFromFile | 37357 | 15 | — | 0550-export.js |
| exprForm | 37376 | 1 | — | 0550-export.js |
| histKeyExpr | 37377 | 1 | — | 0550-export.js |
| histFromComma | 37379 | 7 | — | 0550-export.js |
| histFromFile | 37390 | 6 | — | 0550-export.js |
| histExprFromFile | 37399 | 4 | — | 0550-export.js |
| histMinute | 37405 | 1 | — | 0550-export.js |
| histFileSame | 37418 | 23 | — | 0550-export.js |
| histAnswerKey | 37444 | 6 | — | 0550-export.js |
| histSameLine | 37453 | 2 | — | 0550-export.js |
| renumberRead | 37459 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37474 | 6 | — | 0550-export.js |
| parseHistoryFile | 37481 | 94 | — | 0550-export.js |
| histCsvKey | 37600 | 1 | — | 0550-export.js |
| readHistoryFile | 37609 | 85 | histPinned | 0550-export.js |
| historyFileText | 37698 | 1 | — | 0550-export.js |
| exportHistory | 37701 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37732 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37737 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37745 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37755 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37761 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37770 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37788 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37818 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37841 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37848 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37885 | 7 | — | 0570-back-pause.js |
| resetKeys | 37896 | 5 | — | 0570-back-pause.js |
| resetSheet | 37901 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37926 | 12 | — | 0570-back-pause.js |
| undoReady | 37940 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37944 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37946 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37949 | 7 | — | 0570-back-pause.js |
| resetAll | 37956 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37986 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37995 | 23 | — | 0570-back-pause.js |
| defsOf | 38018 | 1 | — | 0570-back-pause.js |
| namesGone | 38020 | 10 | — | 0570-back-pause.js |
| putBackLater | 38033 | 7 | — | 0570-back-pause.js |
| lostSheet | 38042 | 10 | — | 0570-back-pause.js |
| resetUndo | 38052 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38113 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38122 | 4 | — | 0570-back-pause.js |
| plainObj | 38126 | 1 | — | 0570-back-pause.js |
| keptInner | 38128 | 1 | — | 0570-back-pause.js |
| nameOk | 38130 | 1 | — | 0570-back-pause.js |
| textOk | 38131 | 1 | — | 0570-back-pause.js |
| defVarOk | 38132 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38133 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38136 | 2 | — | 0570-back-pause.js |
| backupValue | 38139 | 57 | — | 0570-back-pause.js |
| backupCheck | 38199 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38248 | 4 | — | 0570-back-pause.js |
| utf8Size | 38273 | 10 | — | 0570-back-pause.js |
| megabytes | 38283 | 1 | — | 0570-back-pause.js |
| groupedInt | 38284 | 1 | — | 0570-back-pause.js |
| backupOver | 38286 | 35 | — | 0570-back-pause.js |
| backupData | 38322 | 24 | — | 0570-back-pause.js |
| backupExport | 38346 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38383 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38397 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38415 | 13 | — | 0570-back-pause.js |
| backupArrived | 38429 | 7 | — | 0570-back-pause.js |
| backupSheet | 38437 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38467 | 1 | — | 0570-back-pause.js |
| defineEach | 38469 | 13 | — | 0570-back-pause.js |
| backupApply | 38482 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38533 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38534 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38567 | 3 | — | 0580-boot.js |
| activeSkin | 38570 | 1 | — | 0580-boot.js |
| skinFace | 38572 | 6 | — | 0580-boot.js |
| openSettingAt | 38579 | 8 | — | 0580-boot.js |
| openThemes | 38588 | 5 | — | 0580-boot.js |
| closeSkinTip | 38598 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38599 | 21 | skinTip | 0580-boot.js |
| tellBars | 38623 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38633 | 7 | — | 0580-boot.js |
| addKeyHint | 38641 | 4 | — | 0580-boot.js |
| syncKeyHints | 38645 | 6 | — | 0580-boot.js |
| fitKeyHints | 38653 | 13 | — | 0580-boot.js |
| applyTheme | 38667 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38698 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38723 | 19 | — | 0580-boot.js |
| chooseLanguage | 38745 | 5 | — | 0580-boot.js |
| langAutoLabel | 38751 | 5 | — | 0580-boot.js |
| langAutoNote | 38756 | 1 | — | 0580-boot.js |
| setLanguage | 38757 | 25 | — | 0580-boot.js |
| boot | 38806 | 29 | — | 0580-boot.js |
| startupMark | 38840 | 8 | — | 0580-boot.js |
| startEngine | 38848 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
