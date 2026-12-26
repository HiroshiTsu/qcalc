# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,910、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24528 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32613 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31624 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25945 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5678 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24272 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33505 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27394 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29427 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14611 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36348 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17974 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26604 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23357 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9619 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20663 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34643 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22350 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21435 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18197 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23149 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12052 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31222 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27766 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18761 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34340 | 146 | tools | 0480-tools-1.js |
| revShells | 17453 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17717 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4994 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15315 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12221 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1848 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2843 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29664 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1670 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11361 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1855 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2348 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27947 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8735 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2810 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28060 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31496 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1852 | 57 | 2 | keepLine, releaseKept |
| histSel | 1830 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1857 | 8 | 2 | liveCell, liveCellOff |
| page | 2139 | 7 | 2 | setPage, settingsChanged |
| sugData | 13363 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1832 | 5 | 2 | memAdd, memOp |
| backupTip | 38537 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1830 | 4 | 2 | closeNews, showNews |
| fromBand | 1858 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5607 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5607 | 3 | 2 | commit, commitWork |
| skinTip | 38602 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1830 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1857 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1928 | 2 | 2 | autoFold, foldKeys |
| refitT | 841 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 922 | 1 | 2 | openSettings, saveSettings |
| livePending | 1856 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5607 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12710 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13363 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37240 | 1 | 2 | clearHistImport, importHistory |
| S | 890 | 81 | 1 | openSettings |
| NF | 954 | 46 | 1 | applyNumFmt |
| commaMode | 954 | 30 | 1 | applyNumFmt |
| engineReady | 3556 | 11 | 1 | startEngine |
| ansNos | 1688 | 10 | 1 | setAnsNos |
| PRO | 1233 | 6 | 1 | proChanged |
| keysFolded | 2392 | 6 | 1 | foldKeys |
| rpnKeys | 2303 | 5 | 1 | buildKeypad |
| dualKeys | 2348 | 5 | 1 | applyDualKeys |
| histTouching | 1871 | 4 | 1 | histTouchEnd |
| digitsSeen | 28849 | 4 | 1 | digitsMark |
| histReveal | 1861 | 3 | 1 | revealHistLine |
| pinch | 1988 | 3 | 1 | bindPinch |
| engineName | 36754 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1856 | 2 | 1 | showPreview |
| progEl | 2520 | 2 | 1 | progBand |
| rpnEl | 2720 | 2 | 1 | rpnPaint |
| previewTimer | 3556 | 2 | 1 | exprChanged |
| busyTimer | 5607 | 2 | 1 | commitWork |
| flashTimer | 5972 | 2 | 1 | flashRecorded |
| iRad | 15721 | 2 | 1 | computeCurveSolid |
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
| kmTitle | 3439 | 1 | — | 0086-key-modes.js |
| kmChoose | 3440 | 5 | — | 0086-key-modes.js |
| kmSet | 3445 | 4 | — | 0086-key-modes.js |
| kmSync | 3450 | 22 | — | 0086-key-modes.js |
| kmLeave | 3473 | 1 | — | 0086-key-modes.js |
| focusExpr | 3474 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3488 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3507 | 9 | — | 0090-elements-2.js |
| givenExpr | 3523 | 23 | — | 0090-elements-2.js |
| normalizeField | 3546 | 7 | — | 0090-elements-2.js |
| noteField | 3563 | 9 | — | 0090-elements-2.js |
| stepField | 3572 | 13 | — | 0090-elements-2.js |
| syncTyping | 3587 | 1 | — | 0090-elements-2.js |
| exprChanged | 3588 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3609 | 1 | — | 0090-elements-2.js |
| asRead | 3610 | 1 | — | 0090-elements-2.js |
| treeProblem | 3612 | 23 | — | 0090-elements-2.js |
| isOpen | 3636 | 1 | — | 0090-elements-2.js |
| updateMathView | 3640 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3673 | 9 | — | 0090-elements-2.js |
| mathMarks | 3685 | 9 | — | 0090-elements-2.js |
| naturalSource | 3698 | 8 | — | 0090-elements-2.js |
| revealAt | 3706 | 10 | — | 0090-elements-2.js |
| revealIn | 3717 | 5 | — | 0090-elements-2.js |
| inputNotes | 3767 | 72 | — | 0090-elements-2.js |
| withNotes | 3841 | 10 | — | 0090-elements-2.js |
| previewFor | 3853 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3878 | 9 | — | 0090-elements-2.js |
| previewRefs | 3890 | 9 | — | 0090-elements-2.js |
| runPreview | 3899 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3937 | 17 | — | 0090-elements-2.js |
| resultOf | 3956 | 1 | — | 0090-elements-2.js |
| shownText | 3957 | 6 | — | 0090-elements-2.js |
| displayResult | 3963 | 7 | — | 0090-elements-2.js |
| copyResultText | 3972 | 5 | — | 0090-elements-2.js |
| latexOf | 3980 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4014 | 20 | — | 0090-elements-2.js |
| ungroupText | 4036 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4042 | 4 | — | 0090-elements-2.js |
| resultText | 4046 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4057 | 40 | — | 0090-elements-2.js |
| supText | 4110 | 1 | — | 0090-elements-2.js |
| topApprox | 4112 | 13 | — | 0090-elements-2.js |
| answerWords | 4128 | 6 | — | 0090-elements-2.js |
| resultLines | 4135 | 7 | — | 0090-elements-2.js |
| hasUnits | 4143 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4149 | 7 | — | 0090-elements-2.js |
| numberNodes | 4159 | 41 | — | 0090-elements-2.js |
| plainInto | 4201 | 14 | — | 0090-elements-2.js |
| groupText | 4221 | 14 | — | 0090-elements-2.js |
| mathWords | 4239 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4303 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4334 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4371 | 7 | — | 0090-elements-2.js |
| showResult | 4378 | 20 | — | 0090-elements-2.js |
| showReply | 4398 | 1 | — | 0090-elements-2.js |
| fitLines | 4401 | 33 | — | 0090-elements-2.js |
| isMathWord | 4437 | 1 | — | 0090-elements-2.js |
| mathResult | 4440 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4651 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4652 | 6 | — | 0090-elements-2.js |
| argName | 4738 | 8 | — | 0090-elements-2.js |
| argNames | 4746 | 1 | — | 0090-elements-2.js |
| kindText | 4747 | 7 | — | 0090-elements-2.js |
| localMessage | 4756 | 16 | — | 0090-elements-2.js |
| sayable | 4780 | 1 | — | 0090-elements-2.js |
| POLE | 4781 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4782 | 1 | — | 0090-elements-2.js |
| typedCall | 4784 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4788 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4799 | 1 | — | 0100-giac-1.js |
| casKind | 4803 | 4 | — | 0100-giac-1.js |
| lateReply | 4807 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4809 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4822 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4823 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4833 | 7 | — | 0100-giac-1.js |
| casHint | 4841 | 13 | — | 0100-giac-1.js |
| casLoad | 4857 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4861 | 9 | — | 0100-giac-1.js |
| casFailText | 4872 | 1 | — | 0100-giac-1.js |
| casPlain | 4879 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4880 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4885 | 6 | — | 0100-giac-1.js |
| casChecks | 4894 | 1 | — | 0100-giac-1.js |
| casSame | 4895 | 1 | — | 0100-giac-1.js |
| casClose | 4895 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4896 | 1 | — | 0100-giac-1.js |
| casCheck | 4896 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4903 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4933 | 21 | — | 0100-giac-1.js |
| casAngled | 4959 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4965 | 16 | — | 0100-giac-1.js |
| casSigned | 4984 | 9 | — | 0100-giac-1.js |
| casTry | 4994 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5142 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5165 | 64 | — | 0100-giac-1.js |
| whyNone | 5230 | 6 | — | 0100-giac-1.js |
| topArgs | 5237 | 10 | — | 0100-giac-1.js |
| orderNote | 5249 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5252 | 1 | — | 0100-giac-1.js |
| engineForm | 5253 | 1 | — | 0100-giac-1.js |
| exactAgain | 5264 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5275 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5313 | 15 | — | 0100-giac-1.js |
| quantityName | 5328 | 1 | — | 0100-giac-1.js |
| dimText | 5330 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5342 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5352 | 11 | — | 0100-giac-1.js |
| targetOf | 5363 | 19 | — | 0100-giac-1.js |
| dimSum | 5383 | 1 | — | 0100-giac-1.js |
| powersOf | 5384 | 1 | — | 0100-giac-1.js |
| sourceOf | 5386 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5405 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5406 | 1 | — | 0100-giac-1.js |
| otherKind | 5407 | 1 | — | 0100-giac-1.js |
| nearKind | 5410 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5460 | 25 | — | 0100-giac-1.js |
| showPreview | 5493 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5505 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5506 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5507 | 36 | — | 0100-giac-1.js |
| inchHint | 5546 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5560 | 1 | — | 0100-giac-1.js |
| symbolNote | 5563 | 21 | — | 0100-giac-1.js |
| inNote | 5585 | 4 | — | 0100-giac-1.js |
| inchNote | 5589 | 10 | — | 0100-giac-1.js |
| cutMessage | 5600 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5622 | 1 | — | 0100-giac-1.js |
| fieldStep | 5623 | 1 | — | 0100-giac-1.js |
| later | 5624 | 1 | — | 0100-giac-1.js |
| waits | 5625 | 1 | — | 0100-giac-1.js |
| commit | 5646 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5665 | 7 | — | 0100-giac-1.js |
| exactCame | 5675 | 3 | — | 0100-giac-1.js |
| commitWork | 5678 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5964 | 1 | — | 0100-giac-1.js |
| keptStale | 5965 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5969 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5973 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5983 | 12 | — | 0100-giac-1.js |
| keepLine | 5995 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6036 | 20 | — | 0100-giac-1.js |
| releaseKept | 6058 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6090 | 1 | — | 0100-giac-1.js |
| keptCut | 6097 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6148 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6173 | 13 | defCount | 0100-giac-1.js |
| saveArgs | 6204 | 16 | — | 0100-giac-1.js |
| definitionMade | 6220 | 27 | — | 0100-giac-1.js |
| setInput | 6247 | 12 | — | 0100-giac-1.js |
| hasAns | 6265 | 1 | — | 0110-giac-2.js |
| ansResolved | 6266 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6287 | 7 | — | 0110-giac-2.js |
| announce | 6319 | 7 | — | 0110-giac-2.js |
| formBoxes | 6352 | 1 | — | 0110-giac-2.js |
| cfRow | 6354 | 1 | — | 0110-giac-2.js |
| cfCol | 6355 | 1 | — | 0110-giac-2.js |
| cfOp | 6356 | 1 | — | 0110-giac-2.js |
| cfBig | 6357 | 1 | — | 0110-giac-2.js |
| cfT | 6358 | 1 | — | 0110-giac-2.js |
| cfLbl | 6359 | 1 | — | 0110-giac-2.js |
| textWidth | 6459 | 1 | — | 0110-giac-2.js |
| cfTeX | 6461 | 1 | — | 0110-giac-2.js |
| renderTeX | 6462 | 4 | — | 0110-giac-2.js |
| scanBox | 6470 | 11 | — | 0110-giac-2.js |
| boxText | 6482 | 5 | — | 0110-giac-2.js |
| asUnknown | 6490 | 5 | — | 0110-giac-2.js |
| formUnknown | 6498 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6500 | 9 | — | 0110-giac-2.js |
| formVar | 6510 | 5 | — | 0110-giac-2.js |
| formValue | 6515 | 10 | — | 0110-giac-2.js |
| eqNames | 6526 | 4 | — | 0110-giac-2.js |
| countEq | 6530 | 1 | — | 0110-giac-2.js |
| formProblems | 6532 | 36 | — | 0110-giac-2.js |
| formMissing | 6569 | 9 | — | 0110-giac-2.js |
| openForm | 6579 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6702 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6764 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6788 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6838 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6842 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6877 | 7 | — | 0110-giac-2.js |
| showCellPos | 6884 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6889 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6918 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6928 | 1 | — | 0110-giac-2.js |
| buildEquations | 6929 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6963 | 2 | — | 0110-giac-2.js |
| removeEquation | 6965 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6976 | 6 | — | 0110-giac-2.js |
| eqSide | 6983 | 5 | — | 0110-giac-2.js |
| solveExpr | 6988 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7002 | 4 | — | 0110-giac-2.js |
| closeForm | 7006 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7018 | 4 | — | 0110-giac-2.js |
| focusBox | 7025 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7034 | 11 | — | 0110-giac-2.js |
| formEnter | 7048 | 17 | — | 0110-giac-2.js |
| formChanged | 7065 | 68 | — | 0110-giac-2.js |
| revealResult | 7137 | 14 | — | 0110-giac-2.js |
| formInsert | 7152 | 17 | — | 0110-giac-2.js |
| formCalculate | 7169 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7202 | 8 | — | 0110-giac-2.js |
| formRestore | 7210 | 8 | — | 0110-giac-2.js |
| formRemember | 7219 | 19 | — | 0110-giac-2.js |
| keepDraft | 7241 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7246 | 5 | — | 0110-giac-2.js |
| formStep | 7252 | 14 | — | 0110-giac-2.js |
| formClear | 7266 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7277 | 23 | — | 0110-giac-2.js |
| matrixCells | 7301 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7311 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7324 | 8 | — | 0110-giac-2.js |
| tableIn | 7341 | 18 | — | 0110-giac-2.js |
| splitRow | 7359 | 1 | — | 0110-giac-2.js |
| pasteValue | 7366 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7374 | 10 | — | 0110-giac-2.js |
| pastedValues | 7385 | 7 | — | 0110-giac-2.js |
| pastedCells | 7393 | 8 | — | 0110-giac-2.js |
| pasteText | 7403 | 6 | — | 0110-giac-2.js |
| clipApi | 7412 | 1 | — | 0110-giac-2.js |
| clipShow | 7415 | 4 | — | 0110-giac-2.js |
| clipLook | 7419 | 8 | — | 0110-giac-2.js |
| clipPaste | 7427 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7440 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7509 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7518 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7547 | 27 | — | 0110-giac-2.js |
| parseBlock | 7575 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7589 | 21 | — | 0110-giac-2.js |
| formPaste | 7610 | 28 | — | 0110-giac-2.js |
| splitTop | 7640 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7651 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7694 | 9 | — | 0110-giac-2.js |
| hasX | 7709 | 1 | — | 0110-giac-2.js |
| r6 | 7710 | 1 | — | 0110-giac-2.js |
| eqVars | 7711 | 4 | — | 0110-giac-2.js |
| formGraphable | 7715 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7735 | 12 | — | 0110-giac-2.js |
| around | 7747 | 1 | — | 0110-giac-2.js |
| pairText | 7748 | 1 | — | 0110-giac-2.js |
| formGraph | 7749 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7833 | 11 | — | 0120-giac-3.js |
| plotSystem | 7845 | 15 | — | 0120-giac-3.js |
| matrixRows | 7871 | 15 | — | 0120-giac-3.js |
| graphRoute | 7886 | 39 | — | 0120-giac-3.js |
| graphOf | 7925 | 23 | — | 0120-giac-3.js |
| graphLabel | 7949 | 2 | — | 0120-giac-3.js |
| plottable | 7956 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7965 | 1 | — | 0120-giac-3.js |
| beforeClose | 7967 | 4 | — | 0120-giac-3.js |
| selectBox | 7973 | 17 | — | 0120-giac-3.js |
| firstPart | 7992 | 1 | — | 0120-giac-3.js |
| referenceParts | 8006 | 1 | — | 0120-giac-3.js |
| referenceText | 8007 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8008 | 1 | — | 0120-giac-3.js |
| lineRefs | 8010 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8011 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8038 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8060 | 1 | — | 0120-giac-3.js |
| refsPut | 8062 | 22 | — | 0120-giac-3.js |
| putAns | 8090 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8101 | 1 | — | 0120-giac-3.js |
| isOwnName | 8112 | 1 | — | 0120-giac-3.js |
| ansApart | 8113 | 1 | — | 0120-giac-3.js |
| ansFixed | 8114 | 12 | — | 0120-giac-3.js |
| ansNot | 8126 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8140 | 1 | — | 0120-giac-3.js |
| hasConstant | 8173 | 4 | — | 0120-giac-3.js |
| rowValue | 8178 | 9 | — | 0120-giac-3.js |
| insertText | 8191 | 1 | — | 0120-giac-3.js |
| wrapValue | 8192 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8195 | 7 | — | 0120-giac-3.js |
| roundHowText | 8203 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8209 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8215 | 1 | — | 0120-giac-3.js |
| sureZeros | 8220 | 5 | — | 0120-giac-3.js |
| farFrom | 8226 | 8 | — | 0120-giac-3.js |
| halfUlp | 8235 | 1 | — | 0120-giac-3.js |
| keptValue | 8243 | 10 | — | 0120-giac-3.js |
| applyUnc | 8255 | 1 | — | 0120-giac-3.js |
| settlePM | 8260 | 1 | — | 0120-giac-3.js |
| settleUnc | 8265 | 23 | — | 0120-giac-3.js |
| pmRight | 8305 | 1 | — | 0120-giac-3.js |
| lossKind | 8306 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8321 | 1 | — | 0120-giac-3.js |
| lossFound | 8325 | 18 | — | 0120-giac-3.js |
| settleLoss | 8345 | 35 | — | 0120-giac-3.js |
| lossPreview | 8382 | 6 | — | 0120-giac-3.js |
| decParts | 8390 | 1 | — | 0120-giac-3.js |
| sigDigits | 8392 | 1 | — | 0120-giac-3.js |
| roundSig | 8394 | 1 | — | 0120-giac-3.js |
| decAgree | 8396 | 1 | — | 0120-giac-3.js |
| curPrecision | 8398 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8402 | 1 | — | 0120-giac-3.js |
| ansBack | 8418 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8436 | 1 | — | 0120-giac-3.js |
| bigGet | 8442 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8445 | 1 | — | 0120-giac-3.js |
| bigTried | 8446 | 1 | — | 0120-giac-3.js |
| hpGet | 8447 | 1 | — | 0120-giac-3.js |
| selUnc | 8451 | 5 | — | 0120-giac-3.js |
| lineUsable | 8457 | 1 | — | 0120-giac-3.js |
| refApprox | 8459 | 7 | — | 0120-giac-3.js |
| refineRefs | 8470 | 36 | — | 0120-giac-3.js |
| askExact | 8516 | 8 | — | 0120-giac-3.js |
| askValue | 8524 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8534 | 23 | — | 0120-giac-3.js |
| knowSure | 8559 | 26 | — | 0120-giac-3.js |
| sureRefs | 8586 | 6 | — | 0120-giac-3.js |
| lineAgain | 8597 | 1 | — | 0120-giac-3.js |
| ungrouped | 8598 | 1 | — | 0120-giac-3.js |
| bigExact | 8599 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8640 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8652 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8658 | 4 | — | 0120-giac-3.js |
| insertResult | 8663 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8702 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8711 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8713 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8719 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8720 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8728 | 1 | — | 0120-giac-3.js |
| renderHistory | 8736 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8775 | 4 | — | 0120-giac-3.js |
| drawOlder | 8779 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8794 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8798 | 12 | — | 0120-giac-3.js |
| historyItem | 8811 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8874 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8900 | 16 | — | 0120-giac-3.js |
| oneItems | 8923 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8924 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8925 | 11 | — | 0120-giac-3.js |
| oneLines | 8936 | 14 | — | 0120-giac-3.js |
| edgeFade | 8952 | 6 | — | 0120-giac-3.js |
| fadeSel | 8962 | 1 | — | 0120-giac-3.js |
| fadesIn | 8963 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8976 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8988 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9019 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9071 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9072 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9080 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9115 | 1 | — | 0120-giac-3.js |
| historyMenu | 9116 | 93 | — | 0120-giac-3.js |
| functionOfX | 9212 | 8 | — | 0120-giac-3.js |
| outerParens | 9221 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9240 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9299 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9309 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9319 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9332 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9337 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9349 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9351 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9364 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9367 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9387 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9393 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9394 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9401 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9431 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9432 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9436 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9454 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9572 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9619 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9810 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9872 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9907 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9928 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11042 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11056 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11059 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11065 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11066 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11083 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11087 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11088 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11100 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11110 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11172 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11212 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11345 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11387 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11394 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11395 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11407 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11408 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11409 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11410 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11416 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11442 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11456 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11463 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11479 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11547 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11589 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11598 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11607 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11616 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11626 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11642 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11650 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11656 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11672 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11677 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11689 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11690 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11692 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11695 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11701 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11714 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11715 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11717 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11724 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11742 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11753 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11758 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11772 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11788 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11795 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11803 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11804 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11853 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11855 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11902 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11920 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11928 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11949 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11950 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11963 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11979 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12013 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12027 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12034 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12035 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12047 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12052 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12213 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12223 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12241 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12250 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12271 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12277 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12298 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12304 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12314 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12329 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12361 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12366 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12405 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12435 | 4 | — | 0150-a-line-of-the.js |
| layers | 12439 | 17 | — | 0150-a-line-of-the.js |
| panel | 12458 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12503 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12578 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12586 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12603 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12654 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12684 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12711 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12716 | 14 | — | 0160-examples.js |
| runStarter | 12730 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12740 | 1 | — | 0160-examples.js |
| useExample | 12882 | 4 | — | 0160-examples.js |
| openExamples | 12886 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12922 | 8 | — | 0170-catalogs.js |
| readCatalog | 12930 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12984 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12992 | 7 | — | 0170-catalogs.js |
| catName | 13040 | 1 | — | 0170-catalogs.js |
| openCatalog | 13202 | 68 | — | 0170-catalogs.js |
| localName | 13275 | 8 | — | 0170-catalogs.js |
| catalogRow | 13283 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13323 | 6 | — | 0170-catalogs.js |
| argSep | 13331 | 1 | — | 0170-catalogs.js |
| syntaxText | 13332 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13343 | 4 | — | 0170-catalogs.js |
| useItem | 13347 | 5 | — | 0170-catalogs.js |
| unitText | 13390 | 5 | — | 0170-catalogs.js |
| loadSugData | 13395 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13402 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13430 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13446 | 15 | — | 0170-catalogs.js |
| unitsIn | 13463 | 14 | — | 0170-catalogs.js |
| unitNote | 13477 | 1 | — | 0170-catalogs.js |
| conversionChips | 13505 | 13 | — | 0170-catalogs.js |
| nameChips | 13520 | 40 | — | 0170-catalogs.js |
| unitCategory | 13561 | 4 | — | 0170-catalogs.js |
| showSuggest | 13565 | 11 | — | 0170-catalogs.js |
| applySuggest | 13577 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13604 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13646 | 62 | — | 0170-catalogs.js |
| argContext | 13714 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13732 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13769 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13801 | 1 | — | 0180-plot.js |
| topParts | 13803 | 12 | — | 0180-plot.js |
| topEquals | 13816 | 9 | — | 0180-plot.js |
| polarText | 13826 | 1 | — | 0180-plot.js |
| lineItems | 13828 | 28 | — | 0180-plot.js |
| equal2dKey | 13860 | 1 | — | 0180-plot.js |
| equal2dFor | 13861 | 9 | — | 0180-plot.js |
| plotItems | 13870 | 7 | — | 0180-plot.js |
| itemDefines | 13880 | 1 | — | 0180-plot.js |
| boxKind | 13895 | 1 | — | 0180-plot.js |
| tRange | 13897 | 1 | — | 0180-plot.js |
| sampleCurve | 13899 | 28 | — | 0180-plot.js |
| marchCells | 13929 | 48 | — | 0180-plot.js |
| gridAxis | 13977 | 1 | — | 0180-plot.js |
| computeImplicit | 13979 | 50 | — | 0180-plot.js |
| implicitWindow | 14030 | 8 | — | 0180-plot.js |
| shownExpr | 14041 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14053 | 1 | — | 0190-sliders.js |
| fkLetters | 14056 | 4 | — | 0190-sliders.js |
| sliderLetters | 14060 | 10 | — | 0190-sliders.js |
| withSliders | 14071 | 4 | — | 0190-sliders.js |
| sliderOf | 14078 | 9 | — | 0190-sliders.js |
| sliderSet | 14087 | 5 | — | 0190-sliders.js |
| sliderValues | 14092 | 5 | — | 0190-sliders.js |
| sliderShown | 14097 | 1 | — | 0190-sliders.js |
| sliderBox | 14100 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14228 | 22 | — | 0190-sliders.js |
| sliderGif | 14252 | 39 | — | 0190-sliders.js |
| frameWithBand | 14292 | 12 | — | 0190-sliders.js |
| closedCurve | 14306 | 6 | — | 0190-sliders.js |
| selfCrossings | 14318 | 35 | — | 0190-sliders.js |
| crossesItself | 14353 | 40 | — | 0190-sliders.js |
| polarCover | 14402 | 42 | — | 0190-sliders.js |
| overlapShare | 14444 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14484 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14515 | 1 | — | 0190-sliders.js |
| curveValue | 14516 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14537 | 23 | — | 0190-sliders.js |
| computeCurves | 14560 | 12 | — | 0190-sliders.js |
| curvesBox | 14573 | 8 | — | 0190-sliders.js |
| drawCurves | 14581 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14601 | 10 | — | 0190-sliders.js |
| openPlot | 14611 | 213 | — | 0190-sliders.js |
| openPlotWith | 14832 | 30 | — | 0190-sliders.js |
| askEngine | 14867 | 4 | — | 0190-sliders.js |
| askNumber | 14876 | 4 | — | 0190-sliders.js |
| askText | 14882 | 1 | — | 0190-sliders.js |
| withoutC | 14886 | 8 | — | 0190-sliders.js |
| applyPending | 14895 | 45 | — | 0190-sliders.js |
| compute | 14940 | 98 | — | 0190-sliders.js |
| autoView | 15038 | 50 | — | 0190-sliders.js |
| ctlRoom | 15089 | 4 | — | 0190-sliders.js |
| withoutRoom | 15094 | 5 | — | 0190-sliders.js |
| gifRoom | 15100 | 5 | — | 0190-sliders.js |
| niceStep | 15105 | 6 | — | 0190-sliders.js |
| fmt | 15112 | 7 | — | 0190-sliders.js |
| gridValues | 15121 | 8 | — | 0190-sliders.js |
| viewOk | 15130 | 4 | — | 0190-sliders.js |
| draw | 15134 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15245 | 27 | — | 0190-sliders.js |
| shortValue | 15274 | 10 | — | 0190-sliders.js |
| zoom | 15284 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15315 | 134 | — | 0190-sliders.js |
| showPoint | 15449 | 22 | — | 0190-sliders.js |
| setItems | 15472 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15504 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15552 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15553 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15558 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15574 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15578 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15579 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15594 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15623 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15633 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15658 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15724 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15725 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15727 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15731 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15742 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15753 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15763 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15789 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15807 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15831 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15843 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15852 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15855 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15857 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15865 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15885 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15908 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15916 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15918 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15932 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15958 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15960 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15966 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15981 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15989 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15991 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16011 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16034 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16040 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16047 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16069 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16100 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16106 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16116 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16148 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16168 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16170 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16180 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16198 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16206 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16213 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16230 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16242 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16255 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16257 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16262 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16268 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16269 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16271 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16272 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16279 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16289 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16297 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16349 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16354 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16362 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16377 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16409 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16478 | 65 | — | 0230-area.js |
| syncAreaBox | 16544 | 8 | — | 0230-area.js |
| setAreaOpen | 16554 | 11 | — | 0230-area.js |
| revToggled | 16567 | 11 | — | 0230-area.js |
| revFailed | 16586 | 6 | — | 0230-area.js |
| revLit | 16592 | 1 | — | 0230-area.js |
| revTo3d | 16593 | 25 | — | 0230-area.js |
| revHint | 16620 | 13 | — | 0230-area.js |
| revReady | 16635 | 7 | — | 0230-area.js |
| buildShapes | 16646 | 27 | — | 0230-area.js |
| buildShapes2d | 16673 | 1 | — | 0230-area.js |
| drawShape2d | 16676 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16688 | 23 | — | 0230-area.js |
| areaG | 16711 | 1 | — | 0230-area.js |
| areaTyped | 16715 | 1 | — | 0230-area.js |
| areaPairChanged | 16716 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16788 | 16 | — | 0230-area.js |
| findCrossings | 16808 | 44 | — | 0230-area.js |
| crossingsOver | 16855 | 12 | — | 0230-area.js |
| niceNumber | 16869 | 14 | — | 0230-area.js |
| short | 16883 | 1 | — | 0230-area.js |
| splitRoots | 16885 | 8 | — | 0230-area.js |
| computeArea | 16896 | 12 | — | 0230-area.js |
| areaNotDrawn | 16909 | 10 | — | 0230-area.js |
| areaKey | 16920 | 4 | — | 0230-area.js |
| showAreaMode | 16924 | 7 | — | 0230-area.js |
| setAreaMode | 16931 | 11 | — | 0230-area.js |
| revealArea | 16943 | 9 | — | 0230-area.js |
| computeAreaOnly | 16953 | 95 | — | 0230-area.js |
| seriesY | 17050 | 11 | — | 0230-area.js |
| drawArea | 17061 | 88 | — | 0230-area.js |
| fmtK | 17150 | 5 | — | 0230-area.js |
| revState | 17156 | 4 | — | 0230-area.js |
| revUndoable | 17160 | 12 | — | 0230-area.js |
| revRestore | 17172 | 7 | — | 0230-area.js |
| revOpen | 17180 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17199 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17200 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17202 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17207 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17219 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17222 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17235 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17250 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17299 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17306 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17313 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17324 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17347 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17368 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17382 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17392 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17396 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17451 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17453 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17599 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17626 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17717 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17863 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17895 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17908 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17924 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17925 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17927 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17939 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17952 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17959 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17963 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17974 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18180 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18197 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18363 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18381 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18384 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18408 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18428 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18435 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18460 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18473 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18539 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18652 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18687 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18700 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18730 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18752 | 1 | — | 0260-volume.js |
| shapeTo3d | 18754 | 7 | — | 0260-volume.js |
| buildVolume3d | 18761 | 146 | — | 0260-volume.js |
| volumeAuto | 18909 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18921 | 7 | — | 0260-volume.js |
| drawSphere | 18930 | 26 | — | 0260-volume.js |
| clearVolume | 18957 | 8 | — | 0260-volume.js |
| setVolumeShade | 18967 | 15 | — | 0260-volume.js |
| solidNow | 18990 | 7 | — | 0260-volume.js |
| showSolidValues | 18997 | 17 | — | 0260-volume.js |
| solidRefresh | 19015 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19020 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19027 | 30 | — | 0260-volume.js |
| volumeSetup | 19058 | 10 | — | 0260-volume.js |
| realRegion | 19078 | 10 | — | 0260-volume.js |
| findRealRegion | 19088 | 58 | — | 0260-volume.js |
| signChanges | 19147 | 9 | — | 0260-volume.js |
| polar | 19156 | 1 | — | 0260-volume.js |
| regionExpr | 19159 | 6 | — | 0260-volume.js |
| regionNumeric | 19167 | 10 | — | 0260-volume.js |
| regionDigits | 19178 | 1 | — | 0260-volume.js |
| regionExact | 19184 | 1 | — | 0260-volume.js |
| regionIntegral | 19187 | 8 | — | 0260-volume.js |
| aboutValue | 19196 | 1 | — | 0260-volume.js |
| computeVolume | 19199 | 32 | — | 0260-volume.js |
| encOffer | 19234 | 9 | — | 0260-volume.js |
| computeSurface | 19245 | 71 | — | 0260-volume.js |
| encD | 19339 | 1 | — | 0260-volume.js |
| encGrid | 19341 | 5 | — | 0260-volume.js |
| encParts | 19347 | 22 | — | 0260-volume.js |
| encEdge | 19371 | 14 | — | 0260-volume.js |
| nearSimples | 19386 | 12 | — | 0260-volume.js |
| nearSimple | 19398 | 1 | — | 0260-volume.js |
| shiftSq | 19400 | 1 | — | 0260-volume.js |
| encValues | 19402 | 1 | — | 0260-volume.js |
| encRound | 19404 | 39 | — | 0260-volume.js |
| encRect | 19445 | 33 | — | 0260-volume.js |
| encSum | 19480 | 28 | — | 0260-volume.js |
| encNumeric | 19510 | 6 | — | 0260-volume.js |
| encText | 19517 | 12 | — | 0260-volume.js |
| encExpr | 19531 | 13 | — | 0260-volume.js |
| encIntegral | 19546 | 20 | — | 0260-volume.js |
| encRegion | 19569 | 34 | — | 0260-volume.js |
| computeEnclosed | 19604 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19694 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19695 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19708 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19720 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19741 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19743 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19843 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19916 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19933 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19933 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19935 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19943 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19958 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19966 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19972 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20007 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20017 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20029 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20113 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20119 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20128 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20207 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20209 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20218 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20243 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20274 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20340 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20360 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20373 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20384 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20385 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20391 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20449 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20450 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20450 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20451 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20452 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20453 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20454 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20491 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20505 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20506 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20512 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20536 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20545 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20580 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20587 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20590 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20597 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20615 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20622 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20650 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20657 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20662 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20663 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20853 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20866 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20916 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20924 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20940 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20974 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20992 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20993 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21000 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21006 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21018 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21023 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21038 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21057 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21078 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21128 | 10 | — | 0290-3d-plot-1.js |
| labText | 21139 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21142 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21143 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21154 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21169 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21174 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21193 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21208 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21237 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21239 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21241 | 1 | — | 0290-3d-plot-1.js |
| digits | 21243 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21253 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21257 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21264 | 29 | — | 0290-3d-plot-1.js |
| digText | 21294 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21303 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21305 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21307 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21311 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21323 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21403 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21412 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21428 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21435 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21608 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21635 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21664 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21685 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21697 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21710 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21723 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21781 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21784 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21813 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21891 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21922 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21963 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22008 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22015 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22021 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22030 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22035 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22041 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22042 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22043 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22047 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22048 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22049 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22057 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22109 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22133 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22190 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22220 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22253 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22277 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22284 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22343 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22350 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22561 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22580 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22623 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22626 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22627 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22629 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22633 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22639 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22754 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22803 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22823 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22958 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22971 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23028 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23149 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23314 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23357 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23558 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23579 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23581 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23592 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23611 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23642 | 1 | — | 0310-3d-plot-3.js |
| pp | 23644 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23647 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23654 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23664 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23671 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23709 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23749 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23757 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23764 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23794 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23796 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23803 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23820 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23834 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23909 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24024 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24094 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24123 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24176 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24201 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24260 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24272 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24524 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24528 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25315 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25328 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25349 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25380 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25600 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25601 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25603 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25612 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25613 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25615 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25618 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25619 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25625 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25636 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25637 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25650 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25683 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25697 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25717 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25740 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25764 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25784 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25801 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25806 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25812 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25826 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25827 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25844 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25870 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25881 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25905 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25918 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25945 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26488 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26494 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26496 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26515 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26573 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26577 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26583 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26591 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26604 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26809 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26871 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26874 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26877 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26878 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26879 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26905 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26912 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26924 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26933 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26953 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26976 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26982 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26986 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27005 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27043 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27087 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27121 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27123 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27124 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27130 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27132 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27144 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27157 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27169 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27180 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27199 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27212 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27234 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27241 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27253 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27258 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27303 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27331 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27346 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27394 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27617 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27642 | 14 | — | 0380-user-definitions.js |
| noteNames | 27657 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27676 | 8 | — | 0380-user-definitions.js |
| noArgument | 27685 | 1 | — | 0380-user-definitions.js |
| savedForm | 27687 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27692 | 30 | — | 0380-user-definitions.js |
| renameDef | 27726 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27737 | 5 | — | 0380-user-definitions.js |
| defsNow | 27743 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27749 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27765 | 1 | — | 0380-user-definitions.js |
| openDefs | 27766 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27921 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27929 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27948 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27976 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27986 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27987 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27996 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28007 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28017 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28061 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28082 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28094 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28107 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28120 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28121 | 28 | — | 0400-history-search-selection.js |
| selKey | 28154 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28155 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28179 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28204 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28212 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28241 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28249 | 12 | — | 0400-history-search-selection.js |
| selMore | 28261 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28334 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28339 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28351 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28352 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28368 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28377 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28407 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28421 | 7 | — | 0410-memory-keys.js |
| showMemory | 28428 | 10 | — | 0410-memory-keys.js |
| memOp | 28444 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28463 | 1 | — | 0410-memory-keys.js |
| memRecall | 28472 | 3 | — | 0410-memory-keys.js |
| memAdd | 28477 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28547 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28553 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28570 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28575 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28592 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28602 | 5 | — | 0420-what-is-new.js |
| CARDS | 28609 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28617 | 5 | — | 0420-what-is-new.js |
| closeNews | 28624 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28625 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28669 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28692 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28693 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28696 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28707 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28709 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28738 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28748 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28753 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28762 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28812 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28814 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28830 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28840 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28850 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28858 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28860 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28881 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28903 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28921 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28930 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28947 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28950 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28956 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28965 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28975 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28986 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29011 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29015 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29022 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29043 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29044 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29058 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29064 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29070 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29085 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29189 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29196 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29224 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29230 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29239 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29246 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29253 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29255 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29261 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29266 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29271 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29272 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29273 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29282 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29287 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29298 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29305 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29329 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29332 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29349 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29380 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29387 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29390 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29393 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29397 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29408 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29427 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29649 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29667 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29669 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29677 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29681 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29688 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29697 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29704 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29711 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29739 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29740 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29744 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29756 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29770 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29832 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29865 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29952 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29965 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30002 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30004 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30006 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30009 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30016 | 1 | — | 0440-everyday-calculations.js |
| grown | 30019 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30021 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30100 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30102 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30141 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30148 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30150 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30151 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30153 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30153 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30155 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30157 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30160 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30164 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30164 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30166 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30167 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30168 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30170 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30172 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30185 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30189 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30190 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30194 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30253 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30263 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30273 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30371 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30445 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30494 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30571 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30615 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30625 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30685 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30692 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30694 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30714 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30715 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30716 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30718 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30721 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30722 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30768 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30783 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30787 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30793 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30799 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30846 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30862 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30864 | 5 | — | 0460-statistics-1.js |
| statNum | 30870 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30885 | 5 | — | 0460-statistics-1.js |
| statVal | 30894 | 4 | — | 0460-statistics-1.js |
| statPlain | 30906 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30917 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30929 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30941 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30954 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30961 | 4 | — | 0460-statistics-1.js |
| statMedian | 30971 | 1 | — | 0460-statistics-1.js |
| statSum | 30975 | 5 | — | 0460-statistics-1.js |
| statOne | 30981 | 17 | — | 0460-statistics-1.js |
| allSame | 31001 | 1 | — | 0460-statistics-1.js |
| statLine | 31004 | 17 | — | 0460-statistics-1.js |
| statR2 | 31023 | 10 | — | 0460-statistics-1.js |
| statModels | 31034 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31154 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31168 | 1 | — | 0460-statistics-1.js |
| notePut | 31169 | 1 | — | 0460-statistics-1.js |
| noteSum | 31170 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31171 | 21 | — | 0460-statistics-1.js |
| slipKey | 31220 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31222 | 155 | — | 0460-statistics-1.js |
| importDecode | 31392 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31410 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31431 | 7 | — | 0460-statistics-1.js |
| importParse | 31439 | 33 | — | 0460-statistics-1.js |
| importFailText | 31472 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31483 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31498 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31574 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31598 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31604 | 2 | — | 0460-statistics-1.js |
| noteWord | 31608 | 1 | — | 0460-statistics-1.js |
| noteUses | 31610 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31624 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32318 | 9 | — | 0470-statistics-2.js |
| DISTS | 32328 | 7 | — | 0470-statistics-2.js |
| distCheck | 32337 | 7 | — | 0470-statistics-2.js |
| distPdf | 32345 | 14 | — | 0470-statistics-2.js |
| distMoments | 32380 | 7 | — | 0470-statistics-2.js |
| distRange | 32387 | 8 | — | 0470-statistics-2.js |
| distExpr | 32401 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32418 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32461 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32489 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32505 | 8 | — | 0470-statistics-2.js |
| tickNum | 32513 | 1 | — | 0470-statistics-2.js |
| binStep | 32517 | 10 | — | 0470-statistics-2.js |
| statPoly | 32528 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32549 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32551 | 1 | — | 0470-statistics-2.js |
| statsNow | 32557 | 1 | — | 0470-statistics-2.js |
| statsWith | 32564 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32576 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32599 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32613 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33363 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33367 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33368 | 1 | — | 0470-statistics-2.js |
| unitKind | 33379 | 1 | — | 0470-statistics-2.js |
| convUnits | 33382 | 1 | — | 0470-statistics-2.js |
| unitShort | 33384 | 1 | — | 0470-statistics-2.js |
| unitName | 33386 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33388 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33389 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33391 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33393 | 4 | — | 0470-statistics-2.js |
| plainText | 33403 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33405 | 6 | — | 0470-statistics-2.js |
| currencySign | 33412 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33417 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33419 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33422 | 1 | — | 0470-statistics-2.js |
| unitParts | 33424 | 12 | — | 0470-statistics-2.js |
| unitFind | 33437 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33451 | 33 | — | 0470-statistics-2.js |
| openConverter | 33486 | 5 | — | 0470-statistics-2.js |
| convertPane | 33498 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33505 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33959 | 1 | — | 0480-tools-1.js |
| toolMatches | 33960 | 6 | — | 0480-tools-1.js |
| toolTexts | 33971 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33984 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33993 | 4 | — | 0480-tools-1.js |
| toolMoment | 34002 | 1 | — | 0480-tools-1.js |
| toolCopy | 34003 | 1 | — | 0480-tools-1.js |
| toolKeep | 34004 | 1 | — | 0480-tools-1.js |
| toolMemo | 34006 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34007 | 1 | — | 0480-tools-1.js |
| itApi | 34008 | 8 | — | 0480-tools-1.js |
| loadCAD | 34017 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34023 | 4 | — | 0480-tools-1.js |
| cadApi | 34027 | 12 | — | 0480-tools-1.js |
| openCAD | 34039 | 4 | — | 0480-tools-1.js |
| pickCad | 34045 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34070 | 8 | — | 0480-tools-1.js |
| cadArrived | 34078 | 26 | — | 0480-tools-1.js |
| loadAR | 34105 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34108 | 4 | — | 0480-tools-1.js |
| arApi | 34114 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34121 | 3 | — | 0480-tools-1.js |
| loadTech | 34127 | 4 | — | 0480-tools-1.js |
| jsonOf | 34131 | 1 | — | 0480-tools-1.js |
| techApi | 34132 | 23 | — | 0480-tools-1.js |
| openTech | 34155 | 3 | — | 0480-tools-1.js |
| openToolLine | 34159 | 1 | — | 0480-tools-1.js |
| itKindOf | 34164 | 17 | — | 0480-tools-1.js |
| itWork | 34181 | 4 | — | 0480-tools-1.js |
| itPreview | 34186 | 8 | — | 0480-tools-1.js |
| itCommit | 34195 | 13 | — | 0480-tools-1.js |
| updateItBand | 34211 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34227 | 3 | — | 0480-tools-1.js |
| useTool | 34230 | 11 | — | 0480-tools-1.js |
| toolRow | 34241 | 5 | — | 0480-tools-1.js |
| openTools | 34246 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34312 | 2 | — | 0480-tools-1.js |
| PV | 34315 | 23 | — | 0480-tools-1.js |
| PHYS | 34340 | 146 | — | 0480-tools-1.js |
| sigDigits | 34487 | 8 | — | 0480-tools-1.js |
| sigRound | 34499 | 16 | — | 0480-tools-1.js |
| unitShow | 34516 | 1 | — | 0480-tools-1.js |
| supNum | 34517 | 1 | — | 0480-tools-1.js |
| unitDim | 34520 | 8 | — | 0480-tools-1.js |
| closedExpr | 34531 | 1 | — | 0480-tools-1.js |
| physValue | 34532 | 16 | — | 0480-tools-1.js |
| physParse | 34549 | 6 | — | 0480-tools-1.js |
| physAsk | 34568 | 1 | — | 0480-tools-1.js |
| physGate | 34570 | 21 | — | 0480-tools-1.js |
| physSolve | 34591 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34643 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34840 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34841 | 1 | — | 0480-tools-1.js |
| prRng | 34844 | 5 | — | 0480-tools-1.js |
| prGcd | 34849 | 1 | — | 0480-tools-1.js |
| prQ | 34850 | 1 | — | 0480-tools-1.js |
| prQtext | 34851 | 1 | — | 0480-tools-1.js |
| prPoly | 34854 | 9 | — | 0480-tools-1.js |
| prMake | 34864 | 75 | — | 0480-tools-1.js |
| prSteps | 34940 | 1 | — | 0480-tools-1.js |
| prAsk | 34941 | 6 | — | 0480-tools-1.js |
| prAnswer | 34948 | 8 | — | 0480-tools-1.js |
| prParts | 34957 | 7 | — | 0480-tools-1.js |
| prJudge | 34965 | 23 | — | 0480-tools-1.js |
| prHint | 34989 | 11 | — | 0480-tools-1.js |
| prRedo | 35000 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35001 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35002 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35006 | 2 | — | 0480-tools-1.js |
| prIsIT | 35008 | 1 | — | 0480-tools-1.js |
| prSub | 35009 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35010 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35011 | 76 | — | 0480-tools-1.js |
| prAskIT | 35087 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35113 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35125 | 18 | — | 0480-tools-1.js |
| prHintIT | 35144 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35172 | 32 | — | 0480-tools-1.js |
| itGoName | 35320 | 6 | — | 0490-tools-2.js |
| itGo | 35326 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35331 | 23 | — | 0490-tools-2.js |
| openITIndex | 35354 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35368 | 13 | — | 0490-tools-2.js |
| prPrint | 35381 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35391 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35501 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35585 | 1 | — | 0490-tools-2.js |
| cardOf | 35594 | 1 | — | 0490-tools-2.js |
| levelName | 35595 | 1 | — | 0490-tools-2.js |
| openLearn | 35596 | 30 | — | 0490-tools-2.js |
| cardGraph | 35627 | 37 | — | 0490-tools-2.js |
| cardExample | 35668 | 18 | — | 0490-tools-2.js |
| cardSection | 35686 | 1 | — | 0490-tools-2.js |
| symLearned | 35703 | 1 | — | 0490-tools-2.js |
| symDictInto | 35704 | 25 | — | 0490-tools-2.js |
| symExample | 35733 | 7 | — | 0490-tools-2.js |
| symSlider | 35741 | 28 | — | 0490-tools-2.js |
| openSymCard | 35770 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35797 | 33 | — | 0490-tools-2.js |
| openCard | 35831 | 34 | — | 0490-tools-2.js |
| autoArgs | 35866 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35867 | 27 | — | 0490-tools-2.js |
| keyWhere | 35898 | 8 | — | 0490-tools-2.js |
| howShown | 35906 | 1 | — | 0490-tools-2.js |
| howGo | 35907 | 1 | — | 0490-tools-2.js |
| howRow | 35908 | 9 | — | 0490-tools-2.js |
| cardForLine | 35918 | 24 | — | 0490-tools-2.js |
| cardKeys | 35943 | 1 | — | 0490-tools-2.js |
| cardHow | 35948 | 7 | — | 0490-tools-2.js |
| lsE | 35956 | 1 | — | 0490-tools-2.js |
| lsS | 35957 | 1 | — | 0490-tools-2.js |
| ownText | 35959 | 1 | — | 0490-tools-2.js |
| lessonFill | 35970 | 10 | — | 0490-tools-2.js |
| prHow | 35982 | 1 | — | 0490-tools-2.js |
| unitSheet | 35985 | 10 | — | 0490-tools-2.js |
| newestLine | 35998 | 1 | — | 0490-tools-2.js |
| openToolId | 35999 | 1 | — | 0490-tools-2.js |
| open3dTry | 36000 | 7 | — | 0490-tools-2.js |
| needLine | 36007 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36008 | 36 | — | 0490-tools-2.js |
| openAppCard | 36044 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36063 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36068 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36076 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36088 | 8 | — | 0500-lists.js |
| openLists | 36096 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36120 | 2 | — | 0510-result-actions.js |
| copyActs | 36122 | 1 | — | 0510-result-actions.js |
| valueSheet | 36123 | 6 | — | 0510-result-actions.js |
| resultSheet | 36137 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36150 | 7 | — | 0510-result-actions.js |
| keepResult | 36165 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36175 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36348 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36556 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36599 | 1 | — | 0520-settings.js |
| updateChips | 36600 | 12 | — | 0520-settings.js |
| fitBar | 36620 | 6 | — | 0520-settings.js |
| fitEntry | 36645 | 27 | — | 0520-settings.js |
| fieldInSight | 36674 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36684 | 10 | — | 0520-settings.js |
| precisionOther | 36695 | 6 | — | 0520-settings.js |
| cycle | 36701 | 7 | — | 0520-settings.js |
| quickNow | 36712 | 1 | — | 0520-settings.js |
| quickSheet | 36713 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36735 | 6 | — | 0520-settings.js |
| saveSettings | 36746 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36764 | 5 | — | 0530-about.js |
| shareApp | 36770 | 6 | — | 0530-about.js |
| sendFeedback | 36778 | 9 | — | 0530-about.js |
| openAbout | 36787 | 51 | — | 0530-about.js |
| loadLicenses | 36839 | 10 | — | 0530-about.js |
| openLicenses | 36849 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36878 | 1 | — | 0540-pro.js |
| proPrompt | 36884 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36921 | 5 | — | 0540-pro.js |
| openTerms | 36929 | 1 | — | 0540-pro.js |
| cautionLine | 36935 | 4 | — | 0540-pro.js |
| joinSentences | 36940 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36945 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36957 | 1 | — | 0540-pro.js |
| PRO_LINE | 36959 | 24 | — | 0540-pro.js |
| PRO_INFO | 36984 | 32 | — | 0540-pro.js |
| proFeatures | 37020 | 7 | — | 0540-pro.js |
| proIco | 37050 | 6 | — | 0540-pro.js |
| freeFeatures | 37057 | 6 | — | 0540-pro.js |
| openPro | 37063 | 7 | — | 0540-pro.js |
| proStrip | 37074 | 18 | — | 0540-pro.js |
| fillPro | 37092 | 78 | — | 0540-pro.js |
| buyPro | 37170 | 4 | — | 0540-pro.js |
| restorePro | 37174 | 5 | — | 0540-pro.js |
| proChanged | 37180 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37196 | 30 | — | 0550-export.js |
| plainNumber | 37231 | 4 | — | 0550-export.js |
| clearHistImport | 37243 | 4 | histImport | 0550-export.js |
| importHistory | 37247 | 6 | histImport | 0550-export.js |
| csvContext | 37268 | 6 | — | 0550-export.js |
| readContext | 37274 | 13 | — | 0550-export.js |
| mapSnapshot | 37287 | 1 | — | 0550-export.js |
| fitFormOk | 37292 | 1 | — | 0550-export.js |
| histArith | 37293 | 1 | — | 0550-export.js |
| histValueOk | 37294 | 1 | — | 0550-export.js |
| saysExact | 37297 | 1 | — | 0550-export.js |
| keptValueOk | 37298 | 1 | — | 0550-export.js |
| histDec | 37306 | 1 | — | 0550-export.js |
| histKindCell | 37314 | 1 | — | 0550-export.js |
| histValueCell | 37322 | 1 | — | 0550-export.js |
| histSolFits | 37325 | 9 | — | 0550-export.js |
| histValueFits | 37337 | 21 | — | 0550-export.js |
| histToolFromFile | 37362 | 15 | — | 0550-export.js |
| exprForm | 37381 | 1 | — | 0550-export.js |
| histKeyExpr | 37382 | 1 | — | 0550-export.js |
| histFromComma | 37384 | 7 | — | 0550-export.js |
| histFromFile | 37395 | 6 | — | 0550-export.js |
| histExprFromFile | 37404 | 4 | — | 0550-export.js |
| histMinute | 37410 | 1 | — | 0550-export.js |
| histFileSame | 37423 | 23 | — | 0550-export.js |
| histAnswerKey | 37449 | 6 | — | 0550-export.js |
| histSameLine | 37458 | 2 | — | 0550-export.js |
| renumberRead | 37464 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37479 | 6 | — | 0550-export.js |
| parseHistoryFile | 37486 | 94 | — | 0550-export.js |
| histCsvKey | 37605 | 1 | — | 0550-export.js |
| readHistoryFile | 37614 | 85 | histPinned | 0550-export.js |
| historyFileText | 37703 | 1 | — | 0550-export.js |
| exportHistory | 37706 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37737 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37742 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37750 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37760 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37766 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37775 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37793 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37823 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37846 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37853 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37890 | 7 | — | 0570-back-pause.js |
| resetKeys | 37901 | 5 | — | 0570-back-pause.js |
| resetSheet | 37906 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37931 | 12 | — | 0570-back-pause.js |
| undoReady | 37945 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37949 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37951 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37954 | 7 | — | 0570-back-pause.js |
| resetAll | 37961 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37991 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38000 | 23 | — | 0570-back-pause.js |
| defsOf | 38023 | 1 | — | 0570-back-pause.js |
| namesGone | 38025 | 10 | — | 0570-back-pause.js |
| putBackLater | 38038 | 7 | — | 0570-back-pause.js |
| lostSheet | 38047 | 10 | — | 0570-back-pause.js |
| resetUndo | 38057 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38118 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38127 | 4 | — | 0570-back-pause.js |
| plainObj | 38131 | 1 | — | 0570-back-pause.js |
| keptInner | 38133 | 1 | — | 0570-back-pause.js |
| nameOk | 38135 | 1 | — | 0570-back-pause.js |
| textOk | 38136 | 1 | — | 0570-back-pause.js |
| defVarOk | 38137 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38138 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38141 | 2 | — | 0570-back-pause.js |
| backupValue | 38144 | 57 | — | 0570-back-pause.js |
| backupCheck | 38204 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38253 | 4 | — | 0570-back-pause.js |
| utf8Size | 38278 | 10 | — | 0570-back-pause.js |
| megabytes | 38288 | 1 | — | 0570-back-pause.js |
| groupedInt | 38289 | 1 | — | 0570-back-pause.js |
| backupOver | 38291 | 35 | — | 0570-back-pause.js |
| backupData | 38327 | 24 | — | 0570-back-pause.js |
| backupExport | 38351 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38388 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38402 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38420 | 13 | — | 0570-back-pause.js |
| backupArrived | 38434 | 7 | — | 0570-back-pause.js |
| backupSheet | 38442 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38472 | 1 | — | 0570-back-pause.js |
| defineEach | 38474 | 13 | — | 0570-back-pause.js |
| backupApply | 38487 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38538 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38539 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38572 | 3 | — | 0580-boot.js |
| activeSkin | 38575 | 1 | — | 0580-boot.js |
| skinFace | 38577 | 6 | — | 0580-boot.js |
| openSettingAt | 38584 | 8 | — | 0580-boot.js |
| openThemes | 38593 | 5 | — | 0580-boot.js |
| closeSkinTip | 38603 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38604 | 21 | skinTip | 0580-boot.js |
| tellBars | 38628 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38638 | 7 | — | 0580-boot.js |
| addKeyHint | 38646 | 4 | — | 0580-boot.js |
| syncKeyHints | 38650 | 6 | — | 0580-boot.js |
| fitKeyHints | 38658 | 13 | — | 0580-boot.js |
| applyTheme | 38672 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38703 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38728 | 19 | — | 0580-boot.js |
| chooseLanguage | 38750 | 5 | — | 0580-boot.js |
| langAutoLabel | 38756 | 5 | — | 0580-boot.js |
| langAutoNote | 38761 | 1 | — | 0580-boot.js |
| setLanguage | 38762 | 25 | — | 0580-boot.js |
| boot | 38811 | 29 | — | 0580-boot.js |
| startupMark | 38845 | 8 | — | 0580-boot.js |
| startEngine | 38853 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
