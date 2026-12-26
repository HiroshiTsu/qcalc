# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,922、ページの関数の一番上の関数 1,779、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24535 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32623 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31634 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25952 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5681 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24279 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33515 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27401 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29437 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14618 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36361 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17981 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26611 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23364 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9626 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20670 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34653 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22357 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21442 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18204 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23156 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12059 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31232 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27773 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18768 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34350 | 146 | tools | 0480-tools-1.js |
| revShells | 17460 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17724 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5001 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15322 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12228 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1848 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2843 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29674 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1670 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11368 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1855 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2348 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27954 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8742 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2810 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28067 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31506 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1852 | 57 | 2 | keepLine, releaseKept |
| histSel | 1830 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1857 | 8 | 2 | liveCell, liveCellOff |
| page | 2139 | 8 | 2 | setPage, settingsChanged |
| sugData | 13370 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1832 | 5 | 2 | memAdd, memOp |
| backupTip | 38549 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1830 | 4 | 2 | closeNews, showNews |
| fromBand | 1858 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5610 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5610 | 3 | 2 | commit, commitWork |
| skinTip | 38614 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1830 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1857 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1928 | 2 | 2 | autoFold, foldKeys |
| refitT | 838 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 922 | 1 | 2 | openSettings, saveSettings |
| livePending | 1856 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5610 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12717 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13370 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37252 | 1 | 2 | clearHistImport, importHistory |
| S | 887 | 81 | 1 | openSettings |
| NF | 954 | 46 | 1 | applyNumFmt |
| commaMode | 954 | 30 | 1 | applyNumFmt |
| engineReady | 3563 | 11 | 1 | startEngine |
| ansNos | 1688 | 10 | 1 | setAnsNos |
| PRO | 1233 | 6 | 1 | proChanged |
| dualKeys | 2348 | 6 | 1 | applyDualKeys |
| keysFolded | 2392 | 6 | 1 | foldKeys |
| rpnKeys | 2303 | 5 | 1 | buildKeypad |
| histTouching | 1871 | 4 | 1 | histTouchEnd |
| digitsSeen | 28859 | 4 | 1 | digitsMark |
| histReveal | 1861 | 3 | 1 | revealHistLine |
| pinch | 1988 | 3 | 1 | bindPinch |
| engineName | 36766 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1856 | 2 | 1 | showPreview |
| progEl | 2520 | 2 | 1 | progBand |
| rpnEl | 2720 | 2 | 1 | rpnPaint |
| previewTimer | 3563 | 2 | 1 | exprChanged |
| busyTimer | 5610 | 2 | 1 | commitWork |
| flashTimer | 5975 | 2 | 1 | flashRecorded |
| iRad | 15728 | 2 | 1 | computeCurveSolid |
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
| textMax | 816 | 1 | — | 0040-settings.js |
| clampText | 817 | 1 | — | 0040-settings.js |
| textFactor | 818 | 1 | — | 0040-settings.js |
| textScale | 819 | 1 | — | 0040-settings.js |
| histScale | 820 | 1 | — | 0040-settings.js |
| wrapMode | 828 | 1 | — | 0040-settings.js |
| wrapChars | 829 | 1 | — | 0040-settings.js |
| applyWrap | 830 | 5 | — | 0040-settings.js |
| applyTextSize | 839 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 855 | 5 | refitT | 0040-settings.js |
| setTextFactor | 862 | 8 | — | 0040-settings.js |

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
| optsFor | 1509 | 4 | — | 0060-pro.js |
| addNotes | 1516 | 4 | — | 0060-pro.js |
| exactBeside | 1523 | 4 | — | 0060-pro.js |
| plainerForms | 1527 | 18 | — | 0060-pro.js |
| engineOpts | 1545 | 7 | — | 0060-pro.js |
| timeLimit | 1575 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1593 | 14 | — | 0070-history.js |
| histLineCheck | 1635 | 16 | — | 0070-history.js |
| validAnsNo | 1651 | 1 | — | 0070-history.js |
| histNoOf | 1669 | 1 | — | 0070-history.js |
| numberLines | 1672 | 6 | histNo | 0070-history.js |
| ansSkip | 1687 | 1 | — | 0070-history.js |
| setAnsNos | 1696 | 4 | ansNos | 0070-history.js |
| ansOf | 1702 | 13 | — | 0070-history.js |
| ansFollowHistory | 1717 | 9 | — | 0070-history.js |
| ansOfNow | 1727 | 7 | — | 0070-history.js |
| keepAsAns | 1736 | 15 | — | 0070-history.js |
| ansAgain | 1751 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1774 | 6 | — | 0070-history.js |
| ansNowAt | 1781 | 6 | — | 0070-history.js |
| toAsk | 1802 | 1 | — | 0070-history.js |
| askUses | 1803 | 16 | — | 0070-history.js |
| saveHistoryNow | 1820 | 1 | — | 0070-history.js |
| trimHistory | 1823 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1882 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1888 | 1 | — | 0080-elements-1.js |
| histUser | 1889 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1890 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1916 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1931 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1942 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1964 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1970 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1989 | 1 | — | 0080-elements-1.js |
| pinchApply | 1992 | 9 | — | 0080-elements-1.js |
| freezeLong | 2005 | 9 | — | 0080-elements-1.js |
| thawLong | 2014 | 1 | — | 0080-elements-1.js |
| bindPinch | 2015 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2125 | 1 | — | 0080-elements-1.js |
| makeKey | 2164 | 46 | — | 0080-elements-1.js |
| bindPress | 2213 | 25 | — | 0080-elements-1.js |
| openVarPop | 2241 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2253 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2259 | 1 | — | 0080-elements-1.js |
| symPage | 2263 | 23 | — | 0080-elements-1.js |
| symFields | 2287 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2304 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2350 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2373 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2374 | 12 | — | 0080-elements-1.js |
| foldKeys | 2393 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2409 | 35 | — | 0080-elements-1.js |
| setPage | 2444 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2457 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2470 | 9 | — | 0080-elements-1.js |
| progOn | 2490 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2491 | 4 | — | 0080-elements-1.js |
| progType | 2496 | 7 | — | 0080-elements-1.js |
| progInt | 2504 | 5 | — | 0080-elements-1.js |
| progParts | 2509 | 11 | — | 0080-elements-1.js |
| progBand | 2521 | 10 | progEl | 0080-elements-1.js |
| progSave | 2531 | 1 | — | 0080-elements-1.js |
| rpnClean | 2547 | 10 | — | 0080-elements-1.js |
| rpnItem | 2558 | 8 | — | 0080-elements-1.js |
| rpnLine | 2567 | 1 | — | 0080-elements-1.js |
| rpnFill | 2569 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2576 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2583 | 1 | — | 0080-elements-1.js |
| rpnSave | 2585 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2586 | 1 | — | 0080-elements-1.js |
| rpnKey | 2590 | 7 | — | 0080-elements-1.js |
| rpnArg | 2600 | 14 | — | 0080-elements-1.js |
| rpnWork | 2617 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2627 | 1 | — | 0080-elements-1.js |
| rpnTake | 2628 | 16 | — | 0080-elements-1.js |
| rpnOp | 2644 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2669 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2680 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2691 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2697 | 7 | — | 0080-elements-1.js |
| rpnShown | 2708 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2721 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2750 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2753 | 6 | — | 0080-elements-1.js |
| progRefresh | 2760 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2765 | 37 | — | 0080-elements-1.js |
| offerUndo | 2811 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2816 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2834 | 6 | — | 0080-elements-1.js |
| nfOpts | 2844 | 1 | — | 0080-elements-1.js |
| tgt | 2848 | 1 | — | 0080-elements-1.js |
| boxed | 2848 | 1 | — | 0080-elements-1.js |
| targetChanged | 2851 | 1 | — | 0080-elements-1.js |
| boxSelected | 2853 | 1 | — | 0080-elements-1.js |
| stepOver | 2855 | 1 | — | 0080-elements-1.js |
| insert | 2856 | 34 | — | 0080-elements-1.js |
| naturalKey | 2895 | 17 | — | 0080-elements-1.js |
| naturalMove | 2914 | 11 | — | 0080-elements-1.js |
| mlOn | 2933 | 1 | — | 0080-elements-1.js |
| mlSetup | 2944 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2975 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2977 | 1 | — | 0080-elements-1.js |
| mlFromField | 2981 | 22 | — | 0080-elements-1.js |
| mlPlain | 3003 | 5 | — | 0080-elements-1.js |
| mlChanged | 3010 | 9 | — | 0080-elements-1.js |
| mlText | 3019 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3020 | 2 | — | 0080-elements-1.js |
| mlWords | 3023 | 5 | — | 0080-elements-1.js |
| mlInsert | 3029 | 14 | — | 0080-elements-1.js |
| mlAction | 3044 | 8 | — | 0080-elements-1.js |
| action | 3052 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3142 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3261 | 14 | — | 0080-elements-1.js |
| autosize | 3275 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3297 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3304 | 15 | — | 0080-elements-1.js |
| revealX | 3319 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3342 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3377 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3378 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3414 | 1 | — | 0086-key-modes.js |
| kmParen | 3416 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3422 | 5 | — | 0086-key-modes.js |
| kmBuild | 3427 | 12 | — | 0086-key-modes.js |
| firstModes | 3440 | 5 | — | 0086-key-modes.js |
| kmTitle | 3445 | 1 | — | 0086-key-modes.js |
| kmChoose | 3446 | 5 | — | 0086-key-modes.js |
| kmSet | 3451 | 4 | — | 0086-key-modes.js |
| kmSync | 3456 | 23 | — | 0086-key-modes.js |
| kmLeave | 3480 | 1 | — | 0086-key-modes.js |
| focusExpr | 3481 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3495 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3514 | 9 | — | 0090-elements-2.js |
| givenExpr | 3530 | 23 | — | 0090-elements-2.js |
| normalizeField | 3553 | 7 | — | 0090-elements-2.js |
| noteField | 3570 | 9 | — | 0090-elements-2.js |
| stepField | 3579 | 13 | — | 0090-elements-2.js |
| syncTyping | 3594 | 1 | — | 0090-elements-2.js |
| exprChanged | 3595 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3616 | 1 | — | 0090-elements-2.js |
| asRead | 3617 | 1 | — | 0090-elements-2.js |
| treeProblem | 3619 | 23 | — | 0090-elements-2.js |
| isOpen | 3643 | 1 | — | 0090-elements-2.js |
| updateMathView | 3647 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3680 | 9 | — | 0090-elements-2.js |
| mathMarks | 3692 | 9 | — | 0090-elements-2.js |
| naturalSource | 3705 | 8 | — | 0090-elements-2.js |
| revealAt | 3713 | 10 | — | 0090-elements-2.js |
| revealIn | 3724 | 5 | — | 0090-elements-2.js |
| inputNotes | 3774 | 72 | — | 0090-elements-2.js |
| withNotes | 3848 | 10 | — | 0090-elements-2.js |
| previewFor | 3860 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3885 | 9 | — | 0090-elements-2.js |
| previewRefs | 3897 | 9 | — | 0090-elements-2.js |
| runPreview | 3906 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3944 | 17 | — | 0090-elements-2.js |
| resultOf | 3963 | 1 | — | 0090-elements-2.js |
| shownText | 3964 | 6 | — | 0090-elements-2.js |
| displayResult | 3970 | 7 | — | 0090-elements-2.js |
| copyResultText | 3979 | 5 | — | 0090-elements-2.js |
| latexOf | 3987 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4021 | 20 | — | 0090-elements-2.js |
| ungroupText | 4043 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4049 | 4 | — | 0090-elements-2.js |
| resultText | 4053 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4064 | 40 | — | 0090-elements-2.js |
| supText | 4117 | 1 | — | 0090-elements-2.js |
| topApprox | 4119 | 13 | — | 0090-elements-2.js |
| answerWords | 4135 | 6 | — | 0090-elements-2.js |
| resultLines | 4142 | 7 | — | 0090-elements-2.js |
| hasUnits | 4150 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4156 | 7 | — | 0090-elements-2.js |
| numberNodes | 4166 | 41 | — | 0090-elements-2.js |
| plainInto | 4208 | 14 | — | 0090-elements-2.js |
| groupText | 4228 | 14 | — | 0090-elements-2.js |
| mathWords | 4246 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4310 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4341 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4378 | 7 | — | 0090-elements-2.js |
| showResult | 4385 | 20 | — | 0090-elements-2.js |
| showReply | 4405 | 1 | — | 0090-elements-2.js |
| fitLines | 4408 | 33 | — | 0090-elements-2.js |
| isMathWord | 4444 | 1 | — | 0090-elements-2.js |
| mathResult | 4447 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4658 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4659 | 6 | — | 0090-elements-2.js |
| argName | 4745 | 8 | — | 0090-elements-2.js |
| argNames | 4753 | 1 | — | 0090-elements-2.js |
| kindText | 4754 | 7 | — | 0090-elements-2.js |
| localMessage | 4763 | 16 | — | 0090-elements-2.js |
| sayable | 4787 | 1 | — | 0090-elements-2.js |
| POLE | 4788 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4789 | 1 | — | 0090-elements-2.js |
| typedCall | 4791 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4795 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4806 | 1 | — | 0100-giac-1.js |
| casKind | 4810 | 4 | — | 0100-giac-1.js |
| lateReply | 4814 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4816 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4829 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4830 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4840 | 7 | — | 0100-giac-1.js |
| casHint | 4848 | 13 | — | 0100-giac-1.js |
| casLoad | 4864 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4868 | 9 | — | 0100-giac-1.js |
| casFailText | 4879 | 1 | — | 0100-giac-1.js |
| casPlain | 4886 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4887 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4892 | 6 | — | 0100-giac-1.js |
| casChecks | 4901 | 1 | — | 0100-giac-1.js |
| casSame | 4902 | 1 | — | 0100-giac-1.js |
| casClose | 4902 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4903 | 1 | — | 0100-giac-1.js |
| casCheck | 4903 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4910 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4940 | 21 | — | 0100-giac-1.js |
| casAngled | 4966 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4972 | 16 | — | 0100-giac-1.js |
| casSigned | 4991 | 9 | — | 0100-giac-1.js |
| casTry | 5001 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5149 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5172 | 64 | — | 0100-giac-1.js |
| whyNone | 5237 | 6 | — | 0100-giac-1.js |
| topArgs | 5244 | 10 | — | 0100-giac-1.js |
| orderNote | 5256 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5259 | 1 | — | 0100-giac-1.js |
| engineForm | 5260 | 1 | — | 0100-giac-1.js |
| exactAgain | 5271 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5282 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5320 | 15 | — | 0100-giac-1.js |
| quantityName | 5335 | 1 | — | 0100-giac-1.js |
| dimText | 5337 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5349 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5359 | 11 | — | 0100-giac-1.js |
| targetOf | 5370 | 17 | — | 0100-giac-1.js |
| dimSum | 5388 | 1 | — | 0100-giac-1.js |
| powersOf | 5389 | 1 | — | 0100-giac-1.js |
| sourceOf | 5391 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5410 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5411 | 1 | — | 0100-giac-1.js |
| otherKind | 5412 | 1 | — | 0100-giac-1.js |
| nearKind | 5415 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5460 | 25 | — | 0100-giac-1.js |
| showPreview | 5493 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5505 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5506 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5507 | 39 | — | 0100-giac-1.js |
| inchHint | 5549 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5563 | 1 | — | 0100-giac-1.js |
| symbolNote | 5566 | 21 | — | 0100-giac-1.js |
| inNote | 5588 | 4 | — | 0100-giac-1.js |
| inchNote | 5592 | 10 | — | 0100-giac-1.js |
| cutMessage | 5603 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5625 | 1 | — | 0100-giac-1.js |
| fieldStep | 5626 | 1 | — | 0100-giac-1.js |
| later | 5627 | 1 | — | 0100-giac-1.js |
| waits | 5628 | 1 | — | 0100-giac-1.js |
| commit | 5649 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5668 | 7 | — | 0100-giac-1.js |
| exactCame | 5678 | 3 | — | 0100-giac-1.js |
| commitWork | 5681 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5967 | 1 | — | 0100-giac-1.js |
| keptStale | 5968 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5972 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5976 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5986 | 12 | — | 0100-giac-1.js |
| keepLine | 5998 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6039 | 20 | — | 0100-giac-1.js |
| releaseKept | 6061 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6093 | 1 | — | 0100-giac-1.js |
| keptCut | 6100 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6151 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6176 | 13 | defCount | 0100-giac-1.js |
| saveArgs | 6207 | 16 | — | 0100-giac-1.js |
| definitionMade | 6223 | 27 | — | 0100-giac-1.js |
| setInput | 6250 | 12 | — | 0100-giac-1.js |
| hasAns | 6268 | 1 | — | 0110-giac-2.js |
| ansResolved | 6269 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6290 | 7 | — | 0110-giac-2.js |
| announce | 6322 | 7 | — | 0110-giac-2.js |
| formBoxes | 6355 | 1 | — | 0110-giac-2.js |
| cfRow | 6357 | 1 | — | 0110-giac-2.js |
| cfCol | 6358 | 1 | — | 0110-giac-2.js |
| cfOp | 6359 | 1 | — | 0110-giac-2.js |
| cfBig | 6360 | 1 | — | 0110-giac-2.js |
| cfT | 6361 | 1 | — | 0110-giac-2.js |
| cfLbl | 6362 | 1 | — | 0110-giac-2.js |
| textWidth | 6462 | 1 | — | 0110-giac-2.js |
| cfTeX | 6464 | 1 | — | 0110-giac-2.js |
| renderTeX | 6465 | 4 | — | 0110-giac-2.js |
| scanBox | 6473 | 11 | — | 0110-giac-2.js |
| boxText | 6485 | 5 | — | 0110-giac-2.js |
| asUnknown | 6493 | 5 | — | 0110-giac-2.js |
| formUnknown | 6501 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6503 | 9 | — | 0110-giac-2.js |
| formVar | 6513 | 5 | — | 0110-giac-2.js |
| formValue | 6518 | 10 | — | 0110-giac-2.js |
| eqNames | 6529 | 4 | — | 0110-giac-2.js |
| countEq | 6533 | 1 | — | 0110-giac-2.js |
| formProblems | 6535 | 36 | — | 0110-giac-2.js |
| formMissing | 6572 | 9 | — | 0110-giac-2.js |
| openForm | 6582 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6705 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6767 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6791 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6841 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6845 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6880 | 7 | — | 0110-giac-2.js |
| showCellPos | 6887 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6892 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6921 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6931 | 1 | — | 0110-giac-2.js |
| buildEquations | 6932 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6966 | 2 | — | 0110-giac-2.js |
| removeEquation | 6968 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6979 | 6 | — | 0110-giac-2.js |
| eqSide | 6986 | 5 | — | 0110-giac-2.js |
| solveExpr | 6991 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7005 | 4 | — | 0110-giac-2.js |
| closeForm | 7009 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7021 | 4 | — | 0110-giac-2.js |
| focusBox | 7028 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7037 | 11 | — | 0110-giac-2.js |
| formEnter | 7051 | 17 | — | 0110-giac-2.js |
| formChanged | 7068 | 68 | — | 0110-giac-2.js |
| revealResult | 7140 | 14 | — | 0110-giac-2.js |
| formInsert | 7155 | 17 | — | 0110-giac-2.js |
| formCalculate | 7172 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7205 | 8 | — | 0110-giac-2.js |
| formRestore | 7213 | 8 | — | 0110-giac-2.js |
| formRemember | 7222 | 19 | — | 0110-giac-2.js |
| keepDraft | 7244 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7249 | 5 | — | 0110-giac-2.js |
| formStep | 7255 | 14 | — | 0110-giac-2.js |
| formClear | 7269 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7280 | 23 | — | 0110-giac-2.js |
| matrixCells | 7304 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7314 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7327 | 8 | — | 0110-giac-2.js |
| tableIn | 7344 | 18 | — | 0110-giac-2.js |
| splitRow | 7362 | 1 | — | 0110-giac-2.js |
| pasteValue | 7369 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7377 | 10 | — | 0110-giac-2.js |
| pastedValues | 7388 | 7 | — | 0110-giac-2.js |
| pastedCells | 7396 | 8 | — | 0110-giac-2.js |
| pasteText | 7406 | 6 | — | 0110-giac-2.js |
| clipApi | 7415 | 1 | — | 0110-giac-2.js |
| clipShow | 7418 | 4 | — | 0110-giac-2.js |
| clipLook | 7422 | 8 | — | 0110-giac-2.js |
| clipPaste | 7430 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7443 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7512 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7521 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7550 | 27 | — | 0110-giac-2.js |
| parseBlock | 7578 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7592 | 21 | — | 0110-giac-2.js |
| formPaste | 7613 | 28 | — | 0110-giac-2.js |
| splitTop | 7643 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7654 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7697 | 9 | — | 0110-giac-2.js |
| hasX | 7712 | 1 | — | 0110-giac-2.js |
| r6 | 7713 | 1 | — | 0110-giac-2.js |
| eqVars | 7714 | 4 | — | 0110-giac-2.js |
| formGraphable | 7718 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7738 | 12 | — | 0110-giac-2.js |
| around | 7750 | 1 | — | 0110-giac-2.js |
| pairText | 7751 | 1 | — | 0110-giac-2.js |
| formGraph | 7752 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7836 | 11 | — | 0120-giac-3.js |
| plotSystem | 7848 | 15 | — | 0120-giac-3.js |
| matrixRows | 7874 | 15 | — | 0120-giac-3.js |
| graphRoute | 7889 | 39 | — | 0120-giac-3.js |
| graphOf | 7928 | 23 | — | 0120-giac-3.js |
| graphLabel | 7952 | 2 | — | 0120-giac-3.js |
| plottable | 7959 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7968 | 1 | — | 0120-giac-3.js |
| beforeClose | 7970 | 4 | — | 0120-giac-3.js |
| selectBox | 7976 | 17 | — | 0120-giac-3.js |
| firstPart | 7995 | 1 | — | 0120-giac-3.js |
| referenceParts | 8009 | 1 | — | 0120-giac-3.js |
| referenceText | 8010 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8011 | 1 | — | 0120-giac-3.js |
| lineRefs | 8013 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8014 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8041 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8063 | 1 | — | 0120-giac-3.js |
| asValue | 8066 | 1 | — | 0120-giac-3.js |
| refsPut | 8068 | 23 | — | 0120-giac-3.js |
| putAns | 8097 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8108 | 1 | — | 0120-giac-3.js |
| isOwnName | 8119 | 1 | — | 0120-giac-3.js |
| ansApart | 8120 | 1 | — | 0120-giac-3.js |
| ansFixed | 8121 | 12 | — | 0120-giac-3.js |
| ansNot | 8133 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8147 | 1 | — | 0120-giac-3.js |
| hasConstant | 8180 | 4 | — | 0120-giac-3.js |
| rowValue | 8185 | 9 | — | 0120-giac-3.js |
| insertText | 8198 | 1 | — | 0120-giac-3.js |
| wrapValue | 8199 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8202 | 7 | — | 0120-giac-3.js |
| roundHowText | 8210 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8216 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8222 | 1 | — | 0120-giac-3.js |
| sureZeros | 8227 | 5 | — | 0120-giac-3.js |
| farFrom | 8233 | 8 | — | 0120-giac-3.js |
| halfUlp | 8242 | 1 | — | 0120-giac-3.js |
| keptValue | 8250 | 10 | — | 0120-giac-3.js |
| applyUnc | 8262 | 1 | — | 0120-giac-3.js |
| settlePM | 8267 | 1 | — | 0120-giac-3.js |
| settleUnc | 8272 | 23 | — | 0120-giac-3.js |
| pmRight | 8312 | 1 | — | 0120-giac-3.js |
| lossKind | 8313 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8328 | 1 | — | 0120-giac-3.js |
| lossFound | 8332 | 18 | — | 0120-giac-3.js |
| settleLoss | 8352 | 35 | — | 0120-giac-3.js |
| lossPreview | 8389 | 6 | — | 0120-giac-3.js |
| decParts | 8397 | 1 | — | 0120-giac-3.js |
| sigDigits | 8399 | 1 | — | 0120-giac-3.js |
| roundSig | 8401 | 1 | — | 0120-giac-3.js |
| decAgree | 8403 | 1 | — | 0120-giac-3.js |
| curPrecision | 8405 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8409 | 1 | — | 0120-giac-3.js |
| ansBack | 8425 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8443 | 1 | — | 0120-giac-3.js |
| bigGet | 8449 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8452 | 1 | — | 0120-giac-3.js |
| bigTried | 8453 | 1 | — | 0120-giac-3.js |
| hpGet | 8454 | 1 | — | 0120-giac-3.js |
| selUnc | 8458 | 5 | — | 0120-giac-3.js |
| lineUsable | 8464 | 1 | — | 0120-giac-3.js |
| refApprox | 8466 | 7 | — | 0120-giac-3.js |
| refineRefs | 8477 | 36 | — | 0120-giac-3.js |
| askExact | 8523 | 8 | — | 0120-giac-3.js |
| askValue | 8531 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8541 | 23 | — | 0120-giac-3.js |
| knowSure | 8566 | 26 | — | 0120-giac-3.js |
| sureRefs | 8593 | 6 | — | 0120-giac-3.js |
| lineAgain | 8604 | 1 | — | 0120-giac-3.js |
| ungrouped | 8605 | 1 | — | 0120-giac-3.js |
| bigExact | 8606 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8647 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8659 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8665 | 4 | — | 0120-giac-3.js |
| insertResult | 8670 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8709 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8718 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8720 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8726 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8727 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8735 | 1 | — | 0120-giac-3.js |
| renderHistory | 8743 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8782 | 4 | — | 0120-giac-3.js |
| drawOlder | 8786 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8801 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8805 | 12 | — | 0120-giac-3.js |
| historyItem | 8818 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8881 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8907 | 16 | — | 0120-giac-3.js |
| oneItems | 8930 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8931 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8932 | 11 | — | 0120-giac-3.js |
| oneLines | 8943 | 14 | — | 0120-giac-3.js |
| edgeFade | 8959 | 6 | — | 0120-giac-3.js |
| fadeSel | 8969 | 1 | — | 0120-giac-3.js |
| fadesIn | 8970 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8983 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8995 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9026 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9078 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9079 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9087 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9122 | 1 | — | 0120-giac-3.js |
| historyMenu | 9123 | 93 | — | 0120-giac-3.js |
| functionOfX | 9219 | 8 | — | 0120-giac-3.js |
| outerParens | 9228 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9247 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9306 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9316 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9326 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9339 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9344 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9356 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9358 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9371 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9374 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9394 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9400 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9401 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9408 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9438 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9439 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9443 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9461 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9579 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9626 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9817 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9879 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9914 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9935 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11049 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11063 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11066 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11072 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11073 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11090 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11094 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11095 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11107 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11117 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11179 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11219 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11352 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11394 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11401 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11402 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11414 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11415 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11416 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11417 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11423 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11449 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11463 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11470 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11486 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11554 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11596 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11605 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11614 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11623 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11633 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11649 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11657 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11663 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11679 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11684 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11696 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11697 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11699 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11702 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11708 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11721 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11722 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11724 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11731 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11749 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11760 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11765 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11779 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11795 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11802 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11810 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11811 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11860 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11862 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11909 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11927 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11935 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11956 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11957 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11970 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11986 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12020 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12034 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12041 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12042 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12054 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12059 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12220 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12230 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12248 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12257 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12278 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12284 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12305 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12311 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12321 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12336 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12368 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12373 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12412 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12442 | 4 | — | 0150-a-line-of-the.js |
| layers | 12446 | 17 | — | 0150-a-line-of-the.js |
| panel | 12465 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12510 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12585 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12593 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12610 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12661 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12691 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12718 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12723 | 14 | — | 0160-examples.js |
| runStarter | 12737 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12747 | 1 | — | 0160-examples.js |
| useExample | 12889 | 4 | — | 0160-examples.js |
| openExamples | 12893 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12929 | 8 | — | 0170-catalogs.js |
| readCatalog | 12937 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12991 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12999 | 7 | — | 0170-catalogs.js |
| catName | 13047 | 1 | — | 0170-catalogs.js |
| openCatalog | 13209 | 68 | — | 0170-catalogs.js |
| localName | 13282 | 8 | — | 0170-catalogs.js |
| catalogRow | 13290 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13330 | 6 | — | 0170-catalogs.js |
| argSep | 13338 | 1 | — | 0170-catalogs.js |
| syntaxText | 13339 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13350 | 4 | — | 0170-catalogs.js |
| useItem | 13354 | 5 | — | 0170-catalogs.js |
| unitText | 13397 | 5 | — | 0170-catalogs.js |
| loadSugData | 13402 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13409 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13437 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13453 | 15 | — | 0170-catalogs.js |
| unitsIn | 13470 | 14 | — | 0170-catalogs.js |
| unitNote | 13484 | 1 | — | 0170-catalogs.js |
| conversionChips | 13512 | 13 | — | 0170-catalogs.js |
| nameChips | 13527 | 40 | — | 0170-catalogs.js |
| unitCategory | 13568 | 4 | — | 0170-catalogs.js |
| showSuggest | 13572 | 11 | — | 0170-catalogs.js |
| applySuggest | 13584 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13611 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13653 | 62 | — | 0170-catalogs.js |
| argContext | 13721 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13739 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13776 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13808 | 1 | — | 0180-plot.js |
| topParts | 13810 | 12 | — | 0180-plot.js |
| topEquals | 13823 | 9 | — | 0180-plot.js |
| polarText | 13833 | 1 | — | 0180-plot.js |
| lineItems | 13835 | 28 | — | 0180-plot.js |
| equal2dKey | 13867 | 1 | — | 0180-plot.js |
| equal2dFor | 13868 | 9 | — | 0180-plot.js |
| plotItems | 13877 | 7 | — | 0180-plot.js |
| itemDefines | 13887 | 1 | — | 0180-plot.js |
| boxKind | 13902 | 1 | — | 0180-plot.js |
| tRange | 13904 | 1 | — | 0180-plot.js |
| sampleCurve | 13906 | 28 | — | 0180-plot.js |
| marchCells | 13936 | 48 | — | 0180-plot.js |
| gridAxis | 13984 | 1 | — | 0180-plot.js |
| computeImplicit | 13986 | 50 | — | 0180-plot.js |
| implicitWindow | 14037 | 8 | — | 0180-plot.js |
| shownExpr | 14048 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14060 | 1 | — | 0190-sliders.js |
| fkLetters | 14063 | 4 | — | 0190-sliders.js |
| sliderLetters | 14067 | 10 | — | 0190-sliders.js |
| withSliders | 14078 | 4 | — | 0190-sliders.js |
| sliderOf | 14085 | 9 | — | 0190-sliders.js |
| sliderSet | 14094 | 5 | — | 0190-sliders.js |
| sliderValues | 14099 | 5 | — | 0190-sliders.js |
| sliderShown | 14104 | 1 | — | 0190-sliders.js |
| sliderBox | 14107 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14235 | 22 | — | 0190-sliders.js |
| sliderGif | 14259 | 39 | — | 0190-sliders.js |
| frameWithBand | 14299 | 12 | — | 0190-sliders.js |
| closedCurve | 14313 | 6 | — | 0190-sliders.js |
| selfCrossings | 14325 | 35 | — | 0190-sliders.js |
| crossesItself | 14360 | 40 | — | 0190-sliders.js |
| polarCover | 14409 | 42 | — | 0190-sliders.js |
| overlapShare | 14451 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14491 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14522 | 1 | — | 0190-sliders.js |
| curveValue | 14523 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14544 | 23 | — | 0190-sliders.js |
| computeCurves | 14567 | 12 | — | 0190-sliders.js |
| curvesBox | 14580 | 8 | — | 0190-sliders.js |
| drawCurves | 14588 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14608 | 10 | — | 0190-sliders.js |
| openPlot | 14618 | 213 | — | 0190-sliders.js |
| openPlotWith | 14839 | 30 | — | 0190-sliders.js |
| askEngine | 14874 | 4 | — | 0190-sliders.js |
| askNumber | 14883 | 4 | — | 0190-sliders.js |
| askText | 14889 | 1 | — | 0190-sliders.js |
| withoutC | 14893 | 8 | — | 0190-sliders.js |
| applyPending | 14902 | 45 | — | 0190-sliders.js |
| compute | 14947 | 98 | — | 0190-sliders.js |
| autoView | 15045 | 50 | — | 0190-sliders.js |
| ctlRoom | 15096 | 4 | — | 0190-sliders.js |
| withoutRoom | 15101 | 5 | — | 0190-sliders.js |
| gifRoom | 15107 | 5 | — | 0190-sliders.js |
| niceStep | 15112 | 6 | — | 0190-sliders.js |
| fmt | 15119 | 7 | — | 0190-sliders.js |
| gridValues | 15128 | 8 | — | 0190-sliders.js |
| viewOk | 15137 | 4 | — | 0190-sliders.js |
| draw | 15141 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15252 | 27 | — | 0190-sliders.js |
| shortValue | 15281 | 10 | — | 0190-sliders.js |
| zoom | 15291 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15322 | 134 | — | 0190-sliders.js |
| showPoint | 15456 | 22 | — | 0190-sliders.js |
| setItems | 15479 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15511 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15559 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15560 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15565 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15581 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15585 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15586 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15601 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15630 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15640 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15665 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15726 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15731 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15732 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15734 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15738 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15749 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15760 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15770 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15796 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15814 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15838 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15850 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15859 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15862 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15864 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15872 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15892 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15915 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15923 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15925 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15939 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15965 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15967 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15973 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15988 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15996 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15998 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16018 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16041 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16047 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16054 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16076 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16107 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16113 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16123 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16155 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16175 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16177 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16187 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16205 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16213 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16220 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16237 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16249 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16262 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16264 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16269 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16275 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16276 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16278 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16279 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16286 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16296 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16304 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16356 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16361 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16369 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16384 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16416 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16485 | 65 | — | 0230-area.js |
| syncAreaBox | 16551 | 8 | — | 0230-area.js |
| setAreaOpen | 16561 | 11 | — | 0230-area.js |
| revToggled | 16574 | 11 | — | 0230-area.js |
| revFailed | 16593 | 6 | — | 0230-area.js |
| revLit | 16599 | 1 | — | 0230-area.js |
| revTo3d | 16600 | 25 | — | 0230-area.js |
| revHint | 16627 | 13 | — | 0230-area.js |
| revReady | 16642 | 7 | — | 0230-area.js |
| buildShapes | 16653 | 27 | — | 0230-area.js |
| buildShapes2d | 16680 | 1 | — | 0230-area.js |
| drawShape2d | 16683 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16695 | 23 | — | 0230-area.js |
| areaG | 16718 | 1 | — | 0230-area.js |
| areaTyped | 16722 | 1 | — | 0230-area.js |
| areaPairChanged | 16723 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16795 | 16 | — | 0230-area.js |
| findCrossings | 16815 | 44 | — | 0230-area.js |
| crossingsOver | 16862 | 12 | — | 0230-area.js |
| niceNumber | 16876 | 14 | — | 0230-area.js |
| short | 16890 | 1 | — | 0230-area.js |
| splitRoots | 16892 | 8 | — | 0230-area.js |
| computeArea | 16903 | 12 | — | 0230-area.js |
| areaNotDrawn | 16916 | 10 | — | 0230-area.js |
| areaKey | 16927 | 4 | — | 0230-area.js |
| showAreaMode | 16931 | 7 | — | 0230-area.js |
| setAreaMode | 16938 | 11 | — | 0230-area.js |
| revealArea | 16950 | 9 | — | 0230-area.js |
| computeAreaOnly | 16960 | 95 | — | 0230-area.js |
| seriesY | 17057 | 11 | — | 0230-area.js |
| drawArea | 17068 | 88 | — | 0230-area.js |
| fmtK | 17157 | 5 | — | 0230-area.js |
| revState | 17163 | 4 | — | 0230-area.js |
| revUndoable | 17167 | 12 | — | 0230-area.js |
| revRestore | 17179 | 7 | — | 0230-area.js |
| revOpen | 17187 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17206 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17207 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17209 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17214 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17226 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17229 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17242 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17257 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17306 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17313 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17320 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17331 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17354 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17375 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17389 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17399 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17403 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17458 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17460 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17606 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17633 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17724 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17870 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17902 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17915 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17931 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17932 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17934 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17946 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17959 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17966 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17970 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17981 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18187 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18204 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18370 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18388 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18391 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18415 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18435 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18442 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18467 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18480 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18546 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18659 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18694 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18707 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18737 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18759 | 1 | — | 0260-volume.js |
| shapeTo3d | 18761 | 7 | — | 0260-volume.js |
| buildVolume3d | 18768 | 146 | — | 0260-volume.js |
| volumeAuto | 18916 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18928 | 7 | — | 0260-volume.js |
| drawSphere | 18937 | 26 | — | 0260-volume.js |
| clearVolume | 18964 | 8 | — | 0260-volume.js |
| setVolumeShade | 18974 | 15 | — | 0260-volume.js |
| solidNow | 18997 | 7 | — | 0260-volume.js |
| showSolidValues | 19004 | 17 | — | 0260-volume.js |
| solidRefresh | 19022 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19027 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19034 | 30 | — | 0260-volume.js |
| volumeSetup | 19065 | 10 | — | 0260-volume.js |
| realRegion | 19085 | 10 | — | 0260-volume.js |
| findRealRegion | 19095 | 58 | — | 0260-volume.js |
| signChanges | 19154 | 9 | — | 0260-volume.js |
| polar | 19163 | 1 | — | 0260-volume.js |
| regionExpr | 19166 | 6 | — | 0260-volume.js |
| regionNumeric | 19174 | 10 | — | 0260-volume.js |
| regionDigits | 19185 | 1 | — | 0260-volume.js |
| regionExact | 19191 | 1 | — | 0260-volume.js |
| regionIntegral | 19194 | 8 | — | 0260-volume.js |
| aboutValue | 19203 | 1 | — | 0260-volume.js |
| computeVolume | 19206 | 32 | — | 0260-volume.js |
| encOffer | 19241 | 9 | — | 0260-volume.js |
| computeSurface | 19252 | 71 | — | 0260-volume.js |
| encD | 19346 | 1 | — | 0260-volume.js |
| encGrid | 19348 | 5 | — | 0260-volume.js |
| encParts | 19354 | 22 | — | 0260-volume.js |
| encEdge | 19378 | 14 | — | 0260-volume.js |
| nearSimples | 19393 | 12 | — | 0260-volume.js |
| nearSimple | 19405 | 1 | — | 0260-volume.js |
| shiftSq | 19407 | 1 | — | 0260-volume.js |
| encValues | 19409 | 1 | — | 0260-volume.js |
| encRound | 19411 | 39 | — | 0260-volume.js |
| encRect | 19452 | 33 | — | 0260-volume.js |
| encSum | 19487 | 28 | — | 0260-volume.js |
| encNumeric | 19517 | 6 | — | 0260-volume.js |
| encText | 19524 | 12 | — | 0260-volume.js |
| encExpr | 19538 | 13 | — | 0260-volume.js |
| encIntegral | 19553 | 20 | — | 0260-volume.js |
| encRegion | 19576 | 34 | — | 0260-volume.js |
| computeEnclosed | 19611 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19701 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19702 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19715 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19727 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19748 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19750 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19850 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19923 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19940 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19940 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19942 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19950 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19965 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19973 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19979 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20014 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20024 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20036 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20120 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20126 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20135 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20214 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20216 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20225 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20250 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20281 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20347 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20367 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20380 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20391 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20392 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20398 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20456 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20457 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20457 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20458 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20459 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20460 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20461 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20498 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20512 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20513 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20519 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20543 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20552 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20587 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20594 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20597 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20604 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20622 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20629 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20657 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20664 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20669 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20670 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20860 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20873 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20923 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20931 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20947 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20981 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20999 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21000 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21007 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21013 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21025 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21030 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21045 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21064 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21085 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21135 | 10 | — | 0290-3d-plot-1.js |
| labText | 21146 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21149 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21150 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21161 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21176 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21181 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21200 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21215 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21244 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21246 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21248 | 1 | — | 0290-3d-plot-1.js |
| digits | 21250 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21260 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21264 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21271 | 29 | — | 0290-3d-plot-1.js |
| digText | 21301 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21310 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21312 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21314 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21318 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21330 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21410 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21419 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21435 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21442 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21615 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21642 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21671 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21692 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21704 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21717 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21730 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21788 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21791 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21820 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21898 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21929 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21970 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22015 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22022 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22028 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22037 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22042 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22048 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22049 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22050 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22054 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22055 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22056 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22064 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22116 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22140 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22197 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22227 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22260 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22284 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22291 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22350 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22357 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22568 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22587 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22630 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22633 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22634 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22636 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22640 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22646 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22761 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22810 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22830 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22965 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22978 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23035 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23156 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23321 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23364 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23565 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23586 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23588 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23599 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23618 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23649 | 1 | — | 0310-3d-plot-3.js |
| pp | 23651 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23654 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23661 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23671 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23678 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23716 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23756 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23764 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23771 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23801 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23803 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23810 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23827 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23841 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23916 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24031 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24101 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24130 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24183 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24208 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24267 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24279 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24531 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24535 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25322 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25335 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25356 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25387 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25607 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25608 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25610 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25619 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25620 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25622 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25625 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25626 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25632 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25643 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25644 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25657 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25690 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25704 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25724 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25747 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25771 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25791 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25808 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25813 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25819 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25833 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25834 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25851 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25877 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25888 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25912 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25925 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25952 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26495 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26501 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26503 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26522 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26580 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26584 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26590 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26598 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26611 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26816 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26878 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26881 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26884 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26885 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26886 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26912 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26919 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26931 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26940 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26960 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26983 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26989 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26993 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27012 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27050 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27094 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27128 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27130 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27131 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27137 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27139 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27151 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27164 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27176 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27187 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27206 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27219 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27241 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27248 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27260 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27265 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27310 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27338 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27353 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27401 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27624 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27649 | 14 | — | 0380-user-definitions.js |
| noteNames | 27664 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27683 | 8 | — | 0380-user-definitions.js |
| noArgument | 27692 | 1 | — | 0380-user-definitions.js |
| savedForm | 27694 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27699 | 30 | — | 0380-user-definitions.js |
| renameDef | 27733 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27744 | 5 | — | 0380-user-definitions.js |
| defsNow | 27750 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27756 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27772 | 1 | — | 0380-user-definitions.js |
| openDefs | 27773 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27928 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27936 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27955 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27983 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27993 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27994 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28003 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28014 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28024 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28068 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28089 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28101 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28114 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28127 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28128 | 28 | — | 0400-history-search-selection.js |
| selKey | 28161 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28162 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28186 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28211 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28219 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28248 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28256 | 12 | — | 0400-history-search-selection.js |
| selMore | 28268 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28341 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28346 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28358 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28359 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28375 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28384 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28414 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28428 | 7 | — | 0410-memory-keys.js |
| showMemory | 28435 | 10 | — | 0410-memory-keys.js |
| memOp | 28451 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28470 | 1 | — | 0410-memory-keys.js |
| memRecall | 28479 | 3 | — | 0410-memory-keys.js |
| memAdd | 28484 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28554 | 9 | — | 0420-what-is-new.js |
| NEWS_23 | 28563 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28580 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28585 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28602 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28612 | 5 | — | 0420-what-is-new.js |
| CARDS | 28619 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28627 | 5 | — | 0420-what-is-new.js |
| closeNews | 28634 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28635 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28679 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28702 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28703 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28706 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28717 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28719 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28748 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28758 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28763 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28772 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28822 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28824 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28840 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28850 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28860 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28868 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28870 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28891 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28913 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28931 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28940 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28957 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28960 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28966 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28975 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28985 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28996 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29021 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29025 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29032 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29053 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29054 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29068 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29074 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29080 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29095 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29199 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29206 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29234 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29240 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29249 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29256 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29263 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29265 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29271 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29276 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29281 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29282 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29283 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29292 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29297 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29308 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29315 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29339 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29342 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29359 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29390 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29397 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29400 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29403 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29407 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29418 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29437 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29659 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29677 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29679 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29687 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29691 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29698 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29707 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29714 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29721 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29749 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29750 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29754 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29766 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29780 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29842 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29875 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29962 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29975 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30012 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30014 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30016 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30019 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30026 | 1 | — | 0440-everyday-calculations.js |
| grown | 30029 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30031 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30110 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30112 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30151 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30158 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30160 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30161 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30163 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30163 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30165 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30167 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30170 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30174 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30174 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30176 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30177 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30178 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30180 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30182 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30195 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30199 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30200 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30204 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30263 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30273 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30283 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30381 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30455 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30504 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30581 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30625 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30635 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30695 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30704 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30724 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30725 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30726 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30728 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30731 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30732 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30778 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30793 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30797 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30803 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30809 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30856 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30872 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30874 | 5 | — | 0460-statistics-1.js |
| statNum | 30880 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30895 | 5 | — | 0460-statistics-1.js |
| statVal | 30904 | 4 | — | 0460-statistics-1.js |
| statPlain | 30916 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30927 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30939 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30951 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30964 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30971 | 4 | — | 0460-statistics-1.js |
| statMedian | 30981 | 1 | — | 0460-statistics-1.js |
| statSum | 30985 | 5 | — | 0460-statistics-1.js |
| statOne | 30991 | 17 | — | 0460-statistics-1.js |
| allSame | 31011 | 1 | — | 0460-statistics-1.js |
| statLine | 31014 | 17 | — | 0460-statistics-1.js |
| statR2 | 31033 | 10 | — | 0460-statistics-1.js |
| statModels | 31044 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31164 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31178 | 1 | — | 0460-statistics-1.js |
| notePut | 31179 | 1 | — | 0460-statistics-1.js |
| noteSum | 31180 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31181 | 21 | — | 0460-statistics-1.js |
| slipKey | 31230 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31232 | 155 | — | 0460-statistics-1.js |
| importDecode | 31402 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31420 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31441 | 7 | — | 0460-statistics-1.js |
| importParse | 31449 | 33 | — | 0460-statistics-1.js |
| importFailText | 31482 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31493 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31508 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31584 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31608 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31614 | 2 | — | 0460-statistics-1.js |
| noteWord | 31618 | 1 | — | 0460-statistics-1.js |
| noteUses | 31620 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31634 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32328 | 9 | — | 0470-statistics-2.js |
| DISTS | 32338 | 7 | — | 0470-statistics-2.js |
| distCheck | 32347 | 7 | — | 0470-statistics-2.js |
| distPdf | 32355 | 14 | — | 0470-statistics-2.js |
| distMoments | 32390 | 7 | — | 0470-statistics-2.js |
| distRange | 32397 | 8 | — | 0470-statistics-2.js |
| distExpr | 32411 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32428 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32471 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32499 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32515 | 8 | — | 0470-statistics-2.js |
| tickNum | 32523 | 1 | — | 0470-statistics-2.js |
| binStep | 32527 | 10 | — | 0470-statistics-2.js |
| statPoly | 32538 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32559 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32561 | 1 | — | 0470-statistics-2.js |
| statsNow | 32567 | 1 | — | 0470-statistics-2.js |
| statsWith | 32574 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32586 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32609 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32623 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33373 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33377 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33378 | 1 | — | 0470-statistics-2.js |
| unitKind | 33389 | 1 | — | 0470-statistics-2.js |
| convUnits | 33392 | 1 | — | 0470-statistics-2.js |
| unitShort | 33394 | 1 | — | 0470-statistics-2.js |
| unitName | 33396 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33398 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33399 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33401 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33403 | 4 | — | 0470-statistics-2.js |
| plainText | 33413 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33415 | 6 | — | 0470-statistics-2.js |
| currencySign | 33422 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33427 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33429 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33432 | 1 | — | 0470-statistics-2.js |
| unitParts | 33434 | 12 | — | 0470-statistics-2.js |
| unitFind | 33447 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33461 | 33 | — | 0470-statistics-2.js |
| openConverter | 33496 | 5 | — | 0470-statistics-2.js |
| convertPane | 33508 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33515 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33969 | 1 | — | 0480-tools-1.js |
| toolMatches | 33970 | 6 | — | 0480-tools-1.js |
| toolTexts | 33981 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33994 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34003 | 4 | — | 0480-tools-1.js |
| toolMoment | 34012 | 1 | — | 0480-tools-1.js |
| toolCopy | 34013 | 1 | — | 0480-tools-1.js |
| toolKeep | 34014 | 1 | — | 0480-tools-1.js |
| toolMemo | 34016 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34017 | 1 | — | 0480-tools-1.js |
| itApi | 34018 | 8 | — | 0480-tools-1.js |
| loadCAD | 34027 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34033 | 4 | — | 0480-tools-1.js |
| cadApi | 34037 | 12 | — | 0480-tools-1.js |
| openCAD | 34049 | 4 | — | 0480-tools-1.js |
| pickCad | 34055 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34080 | 8 | — | 0480-tools-1.js |
| cadArrived | 34088 | 26 | — | 0480-tools-1.js |
| loadAR | 34115 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34118 | 4 | — | 0480-tools-1.js |
| arApi | 34124 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34131 | 3 | — | 0480-tools-1.js |
| loadTech | 34137 | 4 | — | 0480-tools-1.js |
| jsonOf | 34141 | 1 | — | 0480-tools-1.js |
| techApi | 34142 | 23 | — | 0480-tools-1.js |
| openTech | 34165 | 3 | — | 0480-tools-1.js |
| openToolLine | 34169 | 1 | — | 0480-tools-1.js |
| itKindOf | 34174 | 17 | — | 0480-tools-1.js |
| itWork | 34191 | 4 | — | 0480-tools-1.js |
| itPreview | 34196 | 8 | — | 0480-tools-1.js |
| itCommit | 34205 | 13 | — | 0480-tools-1.js |
| updateItBand | 34221 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34237 | 3 | — | 0480-tools-1.js |
| useTool | 34240 | 11 | — | 0480-tools-1.js |
| toolRow | 34251 | 5 | — | 0480-tools-1.js |
| openTools | 34256 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34322 | 2 | — | 0480-tools-1.js |
| PV | 34325 | 23 | — | 0480-tools-1.js |
| PHYS | 34350 | 146 | — | 0480-tools-1.js |
| sigDigits | 34497 | 8 | — | 0480-tools-1.js |
| sigRound | 34509 | 16 | — | 0480-tools-1.js |
| unitShow | 34526 | 1 | — | 0480-tools-1.js |
| supNum | 34527 | 1 | — | 0480-tools-1.js |
| unitDim | 34530 | 8 | — | 0480-tools-1.js |
| closedExpr | 34541 | 1 | — | 0480-tools-1.js |
| physValue | 34542 | 16 | — | 0480-tools-1.js |
| physParse | 34559 | 6 | — | 0480-tools-1.js |
| physAsk | 34578 | 1 | — | 0480-tools-1.js |
| physGate | 34580 | 21 | — | 0480-tools-1.js |
| physSolve | 34601 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34653 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34850 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34851 | 1 | — | 0480-tools-1.js |
| prRng | 34854 | 5 | — | 0480-tools-1.js |
| prGcd | 34859 | 1 | — | 0480-tools-1.js |
| prQ | 34860 | 1 | — | 0480-tools-1.js |
| prQtext | 34861 | 1 | — | 0480-tools-1.js |
| prPoly | 34864 | 9 | — | 0480-tools-1.js |
| prMake | 34874 | 75 | — | 0480-tools-1.js |
| prSteps | 34950 | 1 | — | 0480-tools-1.js |
| prAsk | 34951 | 6 | — | 0480-tools-1.js |
| prAnswer | 34958 | 8 | — | 0480-tools-1.js |
| prParts | 34967 | 7 | — | 0480-tools-1.js |
| prJudge | 34975 | 23 | — | 0480-tools-1.js |
| prHint | 34999 | 11 | — | 0480-tools-1.js |
| prRedo | 35010 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35011 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35012 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35016 | 2 | — | 0480-tools-1.js |
| prIsIT | 35018 | 1 | — | 0480-tools-1.js |
| prSub | 35019 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35020 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35021 | 76 | — | 0480-tools-1.js |
| prAskIT | 35097 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35123 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35135 | 18 | — | 0480-tools-1.js |
| prHintIT | 35154 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35182 | 32 | — | 0480-tools-1.js |
| itGoName | 35330 | 6 | — | 0490-tools-2.js |
| itGo | 35336 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35341 | 23 | — | 0490-tools-2.js |
| openITIndex | 35364 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35378 | 13 | — | 0490-tools-2.js |
| prPrint | 35391 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35401 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35511 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35595 | 1 | — | 0490-tools-2.js |
| cardOf | 35604 | 1 | — | 0490-tools-2.js |
| levelName | 35605 | 1 | — | 0490-tools-2.js |
| openLearn | 35606 | 30 | — | 0490-tools-2.js |
| cardGraph | 35637 | 37 | — | 0490-tools-2.js |
| cardExample | 35678 | 18 | — | 0490-tools-2.js |
| cardSection | 35696 | 1 | — | 0490-tools-2.js |
| symLearned | 35713 | 1 | — | 0490-tools-2.js |
| symDictInto | 35714 | 25 | — | 0490-tools-2.js |
| symExample | 35743 | 7 | — | 0490-tools-2.js |
| symSlider | 35751 | 28 | — | 0490-tools-2.js |
| openSymCard | 35780 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35807 | 33 | — | 0490-tools-2.js |
| openCard | 35841 | 34 | — | 0490-tools-2.js |
| autoArgs | 35876 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35877 | 27 | — | 0490-tools-2.js |
| keyWhere | 35908 | 8 | — | 0490-tools-2.js |
| howShown | 35916 | 1 | — | 0490-tools-2.js |
| howGo | 35917 | 1 | — | 0490-tools-2.js |
| howRow | 35918 | 9 | — | 0490-tools-2.js |
| cardForLine | 35928 | 24 | — | 0490-tools-2.js |
| cardKeys | 35953 | 1 | — | 0490-tools-2.js |
| cardHow | 35958 | 7 | — | 0490-tools-2.js |
| lsE | 35966 | 1 | — | 0490-tools-2.js |
| lsS | 35967 | 1 | — | 0490-tools-2.js |
| ownText | 35969 | 1 | — | 0490-tools-2.js |
| lessonFill | 35980 | 10 | — | 0490-tools-2.js |
| prHow | 35992 | 1 | — | 0490-tools-2.js |
| unitSheet | 35995 | 10 | — | 0490-tools-2.js |
| newestLine | 36008 | 1 | — | 0490-tools-2.js |
| openToolId | 36009 | 1 | — | 0490-tools-2.js |
| open3dTry | 36010 | 7 | — | 0490-tools-2.js |
| needLine | 36017 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36018 | 36 | — | 0490-tools-2.js |
| openAppCard | 36054 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36073 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36078 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36086 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36098 | 8 | — | 0500-lists.js |
| openLists | 36106 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36130 | 2 | — | 0510-result-actions.js |
| copyActs | 36132 | 1 | — | 0510-result-actions.js |
| valueSheet | 36133 | 6 | — | 0510-result-actions.js |
| resultSheet | 36147 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36160 | 7 | — | 0510-result-actions.js |
| keepResult | 36175 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36185 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36361 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36569 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36611 | 1 | — | 0520-settings.js |
| updateChips | 36612 | 12 | — | 0520-settings.js |
| fitBar | 36632 | 6 | — | 0520-settings.js |
| fitEntry | 36657 | 27 | — | 0520-settings.js |
| fieldInSight | 36686 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36696 | 10 | — | 0520-settings.js |
| precisionOther | 36707 | 6 | — | 0520-settings.js |
| cycle | 36713 | 7 | — | 0520-settings.js |
| quickNow | 36724 | 1 | — | 0520-settings.js |
| quickSheet | 36725 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36747 | 6 | — | 0520-settings.js |
| saveSettings | 36758 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36776 | 5 | — | 0530-about.js |
| shareApp | 36782 | 6 | — | 0530-about.js |
| sendFeedback | 36790 | 9 | — | 0530-about.js |
| openAbout | 36799 | 51 | — | 0530-about.js |
| loadLicenses | 36851 | 10 | — | 0530-about.js |
| openLicenses | 36861 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36890 | 1 | — | 0540-pro.js |
| proPrompt | 36896 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36933 | 5 | — | 0540-pro.js |
| openTerms | 36941 | 1 | — | 0540-pro.js |
| cautionLine | 36947 | 4 | — | 0540-pro.js |
| joinSentences | 36952 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36957 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36969 | 1 | — | 0540-pro.js |
| PRO_LINE | 36971 | 24 | — | 0540-pro.js |
| PRO_INFO | 36996 | 32 | — | 0540-pro.js |
| proFeatures | 37032 | 7 | — | 0540-pro.js |
| proIco | 37062 | 6 | — | 0540-pro.js |
| freeFeatures | 37069 | 6 | — | 0540-pro.js |
| openPro | 37075 | 7 | — | 0540-pro.js |
| proStrip | 37086 | 18 | — | 0540-pro.js |
| fillPro | 37104 | 78 | — | 0540-pro.js |
| buyPro | 37182 | 4 | — | 0540-pro.js |
| restorePro | 37186 | 5 | — | 0540-pro.js |
| proChanged | 37192 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37208 | 30 | — | 0550-export.js |
| plainNumber | 37243 | 4 | — | 0550-export.js |
| clearHistImport | 37255 | 4 | histImport | 0550-export.js |
| importHistory | 37259 | 6 | histImport | 0550-export.js |
| csvContext | 37280 | 6 | — | 0550-export.js |
| readContext | 37286 | 13 | — | 0550-export.js |
| mapSnapshot | 37299 | 1 | — | 0550-export.js |
| fitFormOk | 37304 | 1 | — | 0550-export.js |
| histArith | 37305 | 1 | — | 0550-export.js |
| histValueOk | 37306 | 1 | — | 0550-export.js |
| saysExact | 37309 | 1 | — | 0550-export.js |
| keptValueOk | 37310 | 1 | — | 0550-export.js |
| histDec | 37318 | 1 | — | 0550-export.js |
| histKindCell | 37326 | 1 | — | 0550-export.js |
| histValueCell | 37334 | 1 | — | 0550-export.js |
| histSolFits | 37337 | 9 | — | 0550-export.js |
| histValueFits | 37349 | 21 | — | 0550-export.js |
| histToolFromFile | 37374 | 15 | — | 0550-export.js |
| exprForm | 37393 | 1 | — | 0550-export.js |
| histKeyExpr | 37394 | 1 | — | 0550-export.js |
| histFromComma | 37396 | 7 | — | 0550-export.js |
| histFromFile | 37407 | 6 | — | 0550-export.js |
| histExprFromFile | 37416 | 4 | — | 0550-export.js |
| histMinute | 37422 | 1 | — | 0550-export.js |
| histFileSame | 37435 | 23 | — | 0550-export.js |
| histAnswerKey | 37461 | 6 | — | 0550-export.js |
| histSameLine | 37470 | 2 | — | 0550-export.js |
| renumberRead | 37476 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37491 | 6 | — | 0550-export.js |
| parseHistoryFile | 37498 | 94 | — | 0550-export.js |
| histCsvKey | 37617 | 1 | — | 0550-export.js |
| readHistoryFile | 37626 | 85 | histPinned | 0550-export.js |
| historyFileText | 37715 | 1 | — | 0550-export.js |
| exportHistory | 37718 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37749 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37754 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37762 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37772 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37778 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37787 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37805 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37835 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37858 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37865 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37902 | 7 | — | 0570-back-pause.js |
| resetKeys | 37913 | 5 | — | 0570-back-pause.js |
| resetSheet | 37918 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37943 | 12 | — | 0570-back-pause.js |
| undoReady | 37957 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37961 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37963 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37966 | 7 | — | 0570-back-pause.js |
| resetAll | 37973 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38003 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38012 | 23 | — | 0570-back-pause.js |
| defsOf | 38035 | 1 | — | 0570-back-pause.js |
| namesGone | 38037 | 10 | — | 0570-back-pause.js |
| putBackLater | 38050 | 7 | — | 0570-back-pause.js |
| lostSheet | 38059 | 10 | — | 0570-back-pause.js |
| resetUndo | 38069 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38130 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38139 | 4 | — | 0570-back-pause.js |
| plainObj | 38143 | 1 | — | 0570-back-pause.js |
| keptInner | 38145 | 1 | — | 0570-back-pause.js |
| nameOk | 38147 | 1 | — | 0570-back-pause.js |
| textOk | 38148 | 1 | — | 0570-back-pause.js |
| defVarOk | 38149 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38150 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38153 | 2 | — | 0570-back-pause.js |
| backupValue | 38156 | 57 | — | 0570-back-pause.js |
| backupCheck | 38216 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38265 | 4 | — | 0570-back-pause.js |
| utf8Size | 38290 | 10 | — | 0570-back-pause.js |
| megabytes | 38300 | 1 | — | 0570-back-pause.js |
| groupedInt | 38301 | 1 | — | 0570-back-pause.js |
| backupOver | 38303 | 35 | — | 0570-back-pause.js |
| backupData | 38339 | 24 | — | 0570-back-pause.js |
| backupExport | 38363 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38400 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38414 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38432 | 13 | — | 0570-back-pause.js |
| backupArrived | 38446 | 7 | — | 0570-back-pause.js |
| backupSheet | 38454 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38484 | 1 | — | 0570-back-pause.js |
| defineEach | 38486 | 13 | — | 0570-back-pause.js |
| backupApply | 38499 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38550 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38551 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38584 | 3 | — | 0580-boot.js |
| activeSkin | 38587 | 1 | — | 0580-boot.js |
| skinFace | 38589 | 6 | — | 0580-boot.js |
| openSettingAt | 38596 | 8 | — | 0580-boot.js |
| openThemes | 38605 | 5 | — | 0580-boot.js |
| closeSkinTip | 38615 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38616 | 21 | skinTip | 0580-boot.js |
| tellBars | 38640 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38650 | 7 | — | 0580-boot.js |
| addKeyHint | 38658 | 4 | — | 0580-boot.js |
| syncKeyHints | 38662 | 6 | — | 0580-boot.js |
| fitKeyHints | 38670 | 13 | — | 0580-boot.js |
| applyTheme | 38684 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38715 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38740 | 19 | — | 0580-boot.js |
| chooseLanguage | 38762 | 5 | — | 0580-boot.js |
| langAutoLabel | 38768 | 5 | — | 0580-boot.js |
| langAutoNote | 38773 | 1 | — | 0580-boot.js |
| setLanguage | 38774 | 25 | — | 0580-boot.js |
| boot | 38823 | 29 | — | 0580-boot.js |
| startupMark | 38857 | 8 | — | 0580-boot.js |
| startEngine | 38865 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
