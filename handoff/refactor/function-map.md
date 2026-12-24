# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,965、ページの関数の一番上の関数 1,646、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22989 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30895 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29926 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24376 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5171 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22733 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25814 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27794 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34458 | 208 | settings | 0520-settings.js |
| openPlot | 13620 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31647 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16543 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25028 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21819 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32706 | 189 | tools | 0480-tools-1.js |
| openWhole | 8958 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19137 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20812 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19903 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16766 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21611 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11327 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29526 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26167 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32448 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16286 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17329 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4646 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16038 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14318 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11495 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1788 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2779 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28028 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1632 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10688 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1795 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2284 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2520 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26339 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8081 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2744 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26467 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29799 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1792 | 49 | 2 | keepLine, releaseKept |
| histSel | 1770 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1797 | 7 | 2 | liveCell, liveCellOff |
| page | 2079 | 7 | 2 | setPage, settingsChanged |
| sugData | 12444 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1772 | 5 | 2 | memAdd, memOp |
| backupTip | 36592 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1770 | 4 | 2 | closeNews, showNews |
| fromBand | 1798 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5137 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5137 | 3 | 2 | commit, commitWork |
| skinTip | 36657 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1770 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1797 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1868 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1796 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5137 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11878 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12444 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35300 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3422 | 11 | 1 | startEngine |
| ansNos | 1650 | 10 | 1 | setAnsNos |
| PRO | 1198 | 6 | 1 | proChanged |
| keysFolded | 2328 | 6 | 1 | foldKeys |
| dualKeys | 2284 | 5 | 1 | applyDualKeys |
| histTouching | 1811 | 4 | 1 | histTouchEnd |
| rpnKeys | 2239 | 4 | 1 | buildKeypad |
| digitsSeen | 27232 | 4 | 1 | digitsMark |
| histReveal | 1801 | 3 | 1 | revealHistLine |
| pinch | 1928 | 3 | 1 | bindPinch |
| engineName | 34813 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1796 | 2 | 1 | showPreview |
| progEl | 2456 | 2 | 1 | progBand |
| previewTimer | 3422 | 2 | 1 | exprChanged |
| busyTimer | 5137 | 2 | 1 | commitWork |
| flashTimer | 5457 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 7 | toastTimer | 0020-helpers.js |
| copyText | 392 | 4 | — | 0020-helpers.js |
| openUrl | 396 | 4 | — | 0020-helpers.js |
| manualLang | 410 | 1 | — | 0020-helpers.js |
| manualUrl | 411 | 1 | — | 0020-helpers.js |
| manualPdf | 412 | 1 | — | 0020-helpers.js |
| loadManual | 413 | 11 | — | 0020-helpers.js |
| openManualWeb | 425 | 4 | — | 0020-helpers.js |
| openManual | 430 | 13 | — | 0020-helpers.js |
| renderManual | 443 | 32 | — | 0020-helpers.js |
| manualGo | 475 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 575 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |
| saveSettings | 889 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 909 | 4 | — | 0050-number-format.js |
| localeFormat | 916 | 11 | — | 0050-number-format.js |
| groupLike | 934 | 14 | — | 0050-number-format.js |
| applyNumFmt | 949 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 981 | 14 | — | 0050-number-format.js |
| isDigit | 995 | 1 | — | 0050-number-format.js |
| ungroupDots | 1001 | 5 | — | 0050-number-format.js |
| unApart | 1009 | 1 | — | 0050-number-format.js |
| toInternal | 1010 | 12 | — | 0050-number-format.js |
| basedPoint | 1023 | 1 | — | 0050-number-format.js |
| toDisplay | 1026 | 1 | — | 0050-number-format.js |
| answerDisplay | 1028 | 1 | — | 0050-number-format.js |
| withSigns | 1029 | 7 | — | 0050-number-format.js |
| displayed | 1036 | 8 | — | 0050-number-format.js |
| mathSource | 1061 | 13 | — | 0050-number-format.js |
| commaMath | 1075 | 17 | — | 0050-number-format.js |
| decSign | 1093 | 1 | — | 0050-number-format.js |
| digitSpaces | 1105 | 23 | — | 0050-number-format.js |
| groupedRun | 1131 | 11 | — | 0050-number-format.js |
| barsProblem | 1145 | 5 | — | 0050-number-format.js |
| formatProblem | 1151 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1199 | 8 | — | 0060-pro.js |
| proOffered | 1207 | 1 | — | 0060-pro.js |
| hasPro | 1208 | 1 | — | 0060-pro.js |
| proGate | 1279 | 6 | — | 0060-pro.js |
| maxPrecision | 1285 | 1 | — | 0060-pro.js |
| try3dLeft | 1295 | 4 | — | 0060-pro.js |
| can3d | 1299 | 1 | — | 0060-pro.js |
| may3d | 1301 | 1 | — | 0060-pro.js |
| open3dOk | 1303 | 6 | — | 0060-pro.js |
| startTry3d | 1309 | 6 | — | 0060-pro.js |
| endTry3d | 1316 | 7 | — | 0060-pro.js |
| showTry3d | 1323 | 1 | — | 0060-pro.js |
| trycadLeft | 1328 | 1 | — | 0060-pro.js |
| trycadMark | 1332 | 1 | — | 0060-pro.js |
| trycadWasOn | 1333 | 1 | — | 0060-pro.js |
| cadOk | 1334 | 12 | — | 0060-pro.js |
| endTrycad | 1346 | 6 | — | 0060-pro.js |
| left3d | 1354 | 6 | — | 0060-pro.js |
| reviewApi | 1384 | 4 | — | 0060-pro.js |
| reviewRec | 1388 | 1 | — | 0060-pro.js |
| installTime | 1396 | 6 | — | 0060-pro.js |
| reviewWhy | 1403 | 22 | — | 0060-pro.js |
| reviewMoment | 1426 | 6 | — | 0060-pro.js |
| askReview | 1432 | 6 | — | 0060-pro.js |
| reviewNote | 1438 | 1 | — | 0060-pro.js |
| noteUse | 1444 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1449 | 9 | — | 0060-pro.js |
| reviewDone | 1459 | 7 | — | 0060-pro.js |
| decimalsOnly | 1473 | 1 | — | 0060-pro.js |
| optsFor | 1474 | 4 | — | 0060-pro.js |
| addNotes | 1481 | 4 | — | 0060-pro.js |
| exactBeside | 1488 | 4 | — | 0060-pro.js |
| plainerForms | 1492 | 17 | — | 0060-pro.js |
| engineOpts | 1509 | 7 | — | 0060-pro.js |
| timeLimit | 1539 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1557 | 14 | — | 0070-history.js |
| histLineCheck | 1597 | 16 | — | 0070-history.js |
| validAnsNo | 1613 | 1 | — | 0070-history.js |
| histNoOf | 1631 | 1 | — | 0070-history.js |
| numberLines | 1634 | 6 | histNo | 0070-history.js |
| ansSkip | 1649 | 1 | — | 0070-history.js |
| setAnsNos | 1658 | 4 | ansNos | 0070-history.js |
| ansOf | 1664 | 13 | — | 0070-history.js |
| ansFollowHistory | 1679 | 9 | — | 0070-history.js |
| ansOfNow | 1689 | 7 | — | 0070-history.js |
| keepAsAns | 1698 | 15 | — | 0070-history.js |
| ansNowIndex | 1714 | 6 | — | 0070-history.js |
| ansNowAt | 1721 | 6 | — | 0070-history.js |
| toAsk | 1742 | 1 | — | 0070-history.js |
| askUses | 1743 | 16 | — | 0070-history.js |
| saveHistoryNow | 1760 | 1 | — | 0070-history.js |
| trimHistory | 1763 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1822 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1828 | 1 | — | 0080-elements-1.js |
| histUser | 1829 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1830 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1856 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1871 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1882 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1904 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1910 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1929 | 1 | — | 0080-elements-1.js |
| pinchApply | 1932 | 9 | — | 0080-elements-1.js |
| freezeLong | 1945 | 9 | — | 0080-elements-1.js |
| thawLong | 1954 | 1 | — | 0080-elements-1.js |
| bindPinch | 1955 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2065 | 1 | — | 0080-elements-1.js |
| makeKey | 2104 | 45 | — | 0080-elements-1.js |
| bindPress | 2152 | 26 | — | 0080-elements-1.js |
| openVarPop | 2181 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2195 | 1 | — | 0080-elements-1.js |
| symPage | 2199 | 23 | — | 0080-elements-1.js |
| symFields | 2223 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2240 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2286 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2309 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2310 | 12 | — | 0080-elements-1.js |
| foldKeys | 2329 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2345 | 35 | — | 0080-elements-1.js |
| setPage | 2380 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2393 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2406 | 9 | — | 0080-elements-1.js |
| progOn | 2426 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2427 | 4 | — | 0080-elements-1.js |
| progType | 2432 | 7 | — | 0080-elements-1.js |
| progInt | 2440 | 5 | — | 0080-elements-1.js |
| progParts | 2445 | 11 | — | 0080-elements-1.js |
| progBand | 2457 | 10 | progEl | 0080-elements-1.js |
| progSave | 2467 | 1 | — | 0080-elements-1.js |
| rpnClean | 2483 | 10 | — | 0080-elements-1.js |
| rpnItem | 2494 | 8 | — | 0080-elements-1.js |
| rpnLine | 2503 | 1 | — | 0080-elements-1.js |
| rpnFill | 2505 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2512 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2519 | 1 | — | 0080-elements-1.js |
| rpnSave | 2521 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2522 | 1 | — | 0080-elements-1.js |
| rpnKey | 2526 | 7 | — | 0080-elements-1.js |
| rpnArg | 2536 | 14 | — | 0080-elements-1.js |
| rpnWork | 2553 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2563 | 1 | — | 0080-elements-1.js |
| rpnTake | 2564 | 15 | — | 0080-elements-1.js |
| rpnOp | 2579 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2604 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2615 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2626 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2632 | 7 | — | 0080-elements-1.js |
| rpnShown | 2643 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2656 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2687 | 6 | — | 0080-elements-1.js |
| progRefresh | 2694 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2699 | 37 | — | 0080-elements-1.js |
| offerUndo | 2745 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2750 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2768 | 8 | — | 0080-elements-1.js |
| tgt | 2780 | 1 | — | 0080-elements-1.js |
| targetChanged | 2781 | 1 | — | 0080-elements-1.js |
| boxSelected | 2783 | 1 | — | 0080-elements-1.js |
| insert | 2784 | 32 | — | 0080-elements-1.js |
| naturalKey | 2821 | 17 | — | 0080-elements-1.js |
| naturalMove | 2840 | 11 | — | 0080-elements-1.js |
| mlOn | 2858 | 1 | — | 0080-elements-1.js |
| mlSetup | 2869 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2898 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2900 | 1 | — | 0080-elements-1.js |
| mlFromField | 2903 | 12 | — | 0080-elements-1.js |
| mlChanged | 2916 | 12 | — | 0080-elements-1.js |
| mlWords | 2929 | 5 | — | 0080-elements-1.js |
| mlTeX | 2939 | 15 | — | 0080-elements-1.js |
| mlInsert | 2955 | 11 | — | 0080-elements-1.js |
| mlAction | 2967 | 9 | — | 0080-elements-1.js |
| action | 2976 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3066 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3184 | 14 | — | 0080-elements-1.js |
| autosize | 3198 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3220 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3227 | 15 | — | 0080-elements-1.js |
| revealX | 3242 | 15 | — | 0080-elements-1.js |
| focusExpr | 3257 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3275 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3315 | 1 | — | 0086-key-modes.js |
| kmParen | 3317 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3323 | 5 | — | 0086-key-modes.js |
| kmPlace | 3330 | 4 | — | 0086-key-modes.js |
| kmBuild | 3334 | 15 | — | 0086-key-modes.js |
| kmSet | 3349 | 4 | — | 0086-key-modes.js |
| kmSync | 3354 | 18 | — | 0086-key-modes.js |
| kmLeave | 3373 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3377 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3395 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3406 | 6 | — | 0090-elements-2.js |
| normalizeField | 3412 | 7 | — | 0090-elements-2.js |
| noteField | 3429 | 9 | — | 0090-elements-2.js |
| stepField | 3438 | 13 | — | 0090-elements-2.js |
| syncTyping | 3453 | 1 | — | 0090-elements-2.js |
| exprChanged | 3454 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3475 | 1 | — | 0090-elements-2.js |
| asRead | 3476 | 1 | — | 0090-elements-2.js |
| treeProblem | 3478 | 17 | — | 0090-elements-2.js |
| isOpen | 3496 | 1 | — | 0090-elements-2.js |
| updateMathView | 3500 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3530 | 8 | — | 0090-elements-2.js |
| mathMarks | 3541 | 9 | — | 0090-elements-2.js |
| naturalSource | 3553 | 8 | — | 0090-elements-2.js |
| revealAt | 3561 | 10 | — | 0090-elements-2.js |
| revealIn | 3572 | 5 | — | 0090-elements-2.js |
| inputNotes | 3609 | 74 | — | 0090-elements-2.js |
| withNotes | 3685 | 10 | — | 0090-elements-2.js |
| previewFor | 3697 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3722 | 9 | — | 0090-elements-2.js |
| previewRefs | 3734 | 9 | — | 0090-elements-2.js |
| runPreview | 3743 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3780 | 16 | — | 0090-elements-2.js |
| shownText | 3797 | 6 | — | 0090-elements-2.js |
| displayResult | 3803 | 6 | — | 0090-elements-2.js |
| copyResultText | 3811 | 5 | — | 0090-elements-2.js |
| latexOf | 3819 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3853 | 20 | — | 0090-elements-2.js |
| ungroupText | 3875 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3881 | 4 | — | 0090-elements-2.js |
| resultText | 3885 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3896 | 40 | — | 0090-elements-2.js |
| supText | 3949 | 1 | — | 0090-elements-2.js |
| topApprox | 3951 | 13 | — | 0090-elements-2.js |
| resultLines | 3965 | 7 | — | 0090-elements-2.js |
| hasUnits | 3973 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3979 | 7 | — | 0090-elements-2.js |
| numberNodes | 3989 | 41 | — | 0090-elements-2.js |
| plainInto | 4031 | 14 | — | 0090-elements-2.js |
| groupText | 4051 | 14 | — | 0090-elements-2.js |
| mathWords | 4069 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4133 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4164 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4201 | 7 | — | 0090-elements-2.js |
| showResult | 4208 | 20 | — | 0090-elements-2.js |
| showReply | 4228 | 1 | — | 0090-elements-2.js |
| fitLines | 4231 | 33 | — | 0090-elements-2.js |
| isMathWord | 4267 | 1 | — | 0090-elements-2.js |
| mathResult | 4270 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4410 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4411 | 6 | — | 0090-elements-2.js |
| localMessage | 4417 | 13 | — | 0090-elements-2.js |
| sayable | 4438 | 1 | — | 0090-elements-2.js |
| POLE | 4439 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4440 | 1 | — | 0090-elements-2.js |
| typedCall | 4442 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4446 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4457 | 1 | — | 0100-giac-1.js |
| casKind | 4461 | 4 | — | 0100-giac-1.js |
| lateReply | 4465 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4467 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4478 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4479 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4489 | 7 | — | 0100-giac-1.js |
| casHint | 4497 | 13 | — | 0100-giac-1.js |
| casLoad | 4513 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4517 | 9 | — | 0100-giac-1.js |
| casFailText | 4528 | 1 | — | 0100-giac-1.js |
| casPlain | 4535 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4536 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4541 | 6 | — | 0100-giac-1.js |
| casChecks | 4550 | 1 | — | 0100-giac-1.js |
| casSame | 4551 | 1 | — | 0100-giac-1.js |
| casClose | 4551 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4552 | 1 | — | 0100-giac-1.js |
| casCheck | 4552 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4559 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4589 | 21 | — | 0100-giac-1.js |
| casAngled | 4615 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4621 | 12 | — | 0100-giac-1.js |
| casSigned | 4636 | 9 | — | 0100-giac-1.js |
| casTry | 4646 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4792 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4815 | 64 | — | 0100-giac-1.js |
| whyNone | 4880 | 6 | — | 0100-giac-1.js |
| topArgs | 4887 | 10 | — | 0100-giac-1.js |
| orderNote | 4899 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4902 | 1 | — | 0100-giac-1.js |
| engineForm | 4903 | 1 | — | 0100-giac-1.js |
| exactAgain | 4914 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4925 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4963 | 15 | — | 0100-giac-1.js |
| quantityName | 4978 | 1 | — | 0100-giac-1.js |
| dimText | 4980 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4992 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4997 | 25 | — | 0100-giac-1.js |
| showPreview | 5030 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5042 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5043 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5044 | 36 | — | 0100-giac-1.js |
| inchHint | 5083 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5094 | 1 | — | 0100-giac-1.js |
| symbolNote | 5097 | 21 | — | 0100-giac-1.js |
| inchNote | 5118 | 11 | — | 0100-giac-1.js |
| cutMessage | 5130 | 6 | — | 0100-giac-1.js |
| commit | 5152 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5168 | 3 | — | 0100-giac-1.js |
| commitWork | 5171 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5451 | 1 | — | 0100-giac-1.js |
| keptStale | 5452 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5454 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5458 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5465 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5511 | 19 | — | 0100-giac-1.js |
| releaseKept | 5532 | 31 | kept | 0100-giac-1.js |
| keptCut | 5569 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5620 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5645 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5655 | 16 | — | 0100-giac-1.js |
| definitionMade | 5671 | 24 | — | 0100-giac-1.js |
| setInput | 5695 | 11 | — | 0100-giac-1.js |
| hasAns | 5712 | 1 | — | 0110-giac-2.js |
| ansResolved | 5713 | 14 | — | 0110-giac-2.js |
| ansAgain | 5732 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5756 | 7 | — | 0110-giac-2.js |
| announce | 5788 | 7 | — | 0110-giac-2.js |
| formBoxes | 5821 | 1 | — | 0110-giac-2.js |
| cfRow | 5823 | 1 | — | 0110-giac-2.js |
| cfCol | 5824 | 1 | — | 0110-giac-2.js |
| cfOp | 5825 | 1 | — | 0110-giac-2.js |
| cfBig | 5826 | 1 | — | 0110-giac-2.js |
| cfT | 5827 | 1 | — | 0110-giac-2.js |
| cfLbl | 5828 | 1 | — | 0110-giac-2.js |
| textWidth | 5928 | 1 | — | 0110-giac-2.js |
| cfTeX | 5930 | 1 | — | 0110-giac-2.js |
| renderTeX | 5931 | 4 | — | 0110-giac-2.js |
| scanBox | 5939 | 11 | — | 0110-giac-2.js |
| boxText | 5951 | 5 | — | 0110-giac-2.js |
| asUnknown | 5959 | 5 | — | 0110-giac-2.js |
| formUnknown | 5967 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5969 | 9 | — | 0110-giac-2.js |
| formVar | 5979 | 5 | — | 0110-giac-2.js |
| formValue | 5984 | 10 | — | 0110-giac-2.js |
| eqNames | 5995 | 4 | — | 0110-giac-2.js |
| countEq | 5999 | 1 | — | 0110-giac-2.js |
| formProblems | 6001 | 36 | — | 0110-giac-2.js |
| formMissing | 6038 | 9 | — | 0110-giac-2.js |
| openForm | 6048 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6171 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6233 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6257 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6307 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6311 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6346 | 7 | — | 0110-giac-2.js |
| showCellPos | 6353 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6358 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6386 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6396 | 1 | — | 0110-giac-2.js |
| buildEquations | 6397 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6431 | 2 | — | 0110-giac-2.js |
| removeEquation | 6433 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6444 | 6 | — | 0110-giac-2.js |
| eqSide | 6451 | 5 | — | 0110-giac-2.js |
| solveExpr | 6456 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6470 | 4 | — | 0110-giac-2.js |
| closeForm | 6474 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6486 | 4 | — | 0110-giac-2.js |
| focusBox | 6493 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6502 | 11 | — | 0110-giac-2.js |
| formEnter | 6516 | 17 | — | 0110-giac-2.js |
| formChanged | 6533 | 68 | — | 0110-giac-2.js |
| revealResult | 6605 | 14 | — | 0110-giac-2.js |
| formInsert | 6620 | 17 | — | 0110-giac-2.js |
| formCalculate | 6637 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6670 | 8 | — | 0110-giac-2.js |
| formRestore | 6678 | 8 | — | 0110-giac-2.js |
| formRemember | 6687 | 19 | — | 0110-giac-2.js |
| keepDraft | 6709 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6714 | 5 | — | 0110-giac-2.js |
| formStep | 6720 | 14 | — | 0110-giac-2.js |
| formClear | 6734 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6745 | 23 | — | 0110-giac-2.js |
| matrixCells | 6769 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6779 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6792 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6809 | 11 | — | 0110-giac-2.js |
| pasteValue | 6822 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6830 | 10 | — | 0110-giac-2.js |
| pastedValues | 6841 | 12 | — | 0110-giac-2.js |
| pasteText | 6855 | 6 | — | 0110-giac-2.js |
| clipApi | 6864 | 1 | — | 0110-giac-2.js |
| clipShow | 6867 | 4 | — | 0110-giac-2.js |
| clipLook | 6871 | 8 | — | 0110-giac-2.js |
| clipPaste | 6879 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6892 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6959 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6968 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6997 | 27 | — | 0110-giac-2.js |
| parseBlock | 7024 | 17 | — | 0110-giac-2.js |
| formPaste | 7041 | 42 | — | 0110-giac-2.js |
| splitTop | 7085 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7096 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7139 | 9 | — | 0110-giac-2.js |
| hasX | 7154 | 1 | — | 0110-giac-2.js |
| r6 | 7155 | 1 | — | 0110-giac-2.js |
| eqVars | 7156 | 4 | — | 0110-giac-2.js |
| formGraphable | 7160 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7180 | 12 | — | 0110-giac-2.js |
| around | 7192 | 1 | — | 0110-giac-2.js |
| pairText | 7193 | 1 | — | 0110-giac-2.js |
| formGraph | 7194 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7278 | 11 | — | 0120-giac-3.js |
| plotSystem | 7290 | 15 | — | 0120-giac-3.js |
| matrixRows | 7316 | 15 | — | 0120-giac-3.js |
| graphRoute | 7331 | 39 | — | 0120-giac-3.js |
| graphOf | 7370 | 23 | — | 0120-giac-3.js |
| graphLabel | 7394 | 2 | — | 0120-giac-3.js |
| plottable | 7401 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7410 | 1 | — | 0120-giac-3.js |
| beforeClose | 7412 | 4 | — | 0120-giac-3.js |
| selectBox | 7418 | 17 | — | 0120-giac-3.js |
| firstPart | 7437 | 1 | — | 0120-giac-3.js |
| referenceParts | 7451 | 1 | — | 0120-giac-3.js |
| referenceText | 7452 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7453 | 1 | — | 0120-giac-3.js |
| lineRefs | 7455 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7456 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7483 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7490 | 20 | — | 0120-giac-3.js |
| putAns | 7513 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7524 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7526 | 1 | — | 0120-giac-3.js |
| hasConstant | 7557 | 4 | — | 0120-giac-3.js |
| rowValue | 7562 | 9 | — | 0120-giac-3.js |
| insertText | 7574 | 1 | — | 0120-giac-3.js |
| wrapValue | 7575 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7578 | 7 | — | 0120-giac-3.js |
| roundHowText | 7586 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7592 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7598 | 1 | — | 0120-giac-3.js |
| sureZeros | 7603 | 5 | — | 0120-giac-3.js |
| farFrom | 7609 | 8 | — | 0120-giac-3.js |
| halfUlp | 7618 | 1 | — | 0120-giac-3.js |
| keptValue | 7626 | 8 | — | 0120-giac-3.js |
| applyUnc | 7636 | 1 | — | 0120-giac-3.js |
| settlePM | 7641 | 1 | — | 0120-giac-3.js |
| settleUnc | 7646 | 22 | — | 0120-giac-3.js |
| pmRight | 7685 | 1 | — | 0120-giac-3.js |
| lossKind | 7686 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7701 | 1 | — | 0120-giac-3.js |
| lossFound | 7705 | 18 | — | 0120-giac-3.js |
| settleLoss | 7725 | 35 | — | 0120-giac-3.js |
| lossPreview | 7762 | 6 | — | 0120-giac-3.js |
| decParts | 7770 | 1 | — | 0120-giac-3.js |
| sigDigits | 7772 | 1 | — | 0120-giac-3.js |
| roundSig | 7774 | 1 | — | 0120-giac-3.js |
| decAgree | 7776 | 1 | — | 0120-giac-3.js |
| curPrecision | 7778 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7782 | 1 | — | 0120-giac-3.js |
| ansBack | 7798 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7816 | 1 | — | 0120-giac-3.js |
| bigGet | 7822 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7825 | 1 | — | 0120-giac-3.js |
| bigTried | 7826 | 1 | — | 0120-giac-3.js |
| hpGet | 7827 | 1 | — | 0120-giac-3.js |
| selUnc | 7831 | 5 | — | 0120-giac-3.js |
| lineUsable | 7837 | 1 | — | 0120-giac-3.js |
| refApprox | 7839 | 6 | — | 0120-giac-3.js |
| refineRefs | 7849 | 36 | — | 0120-giac-3.js |
| askExact | 7891 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7899 | 10 | — | 0120-giac-3.js |
| knowSure | 7911 | 26 | — | 0120-giac-3.js |
| sureRefs | 7938 | 1 | — | 0120-giac-3.js |
| lineAgain | 7944 | 1 | — | 0120-giac-3.js |
| ungrouped | 7945 | 1 | — | 0120-giac-3.js |
| bigExact | 7946 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7987 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7999 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8005 | 4 | — | 0120-giac-3.js |
| insertResult | 8010 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8048 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8057 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8059 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8065 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8066 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8074 | 1 | — | 0120-giac-3.js |
| renderHistory | 8082 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8121 | 4 | — | 0120-giac-3.js |
| drawOlder | 8125 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8140 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8144 | 12 | — | 0120-giac-3.js |
| historyItem | 8157 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8220 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8246 | 16 | — | 0120-giac-3.js |
| oneItems | 8268 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8269 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8270 | 11 | — | 0120-giac-3.js |
| oneLines | 8281 | 14 | — | 0120-giac-3.js |
| edgeFade | 8297 | 6 | — | 0120-giac-3.js |
| fadeSel | 8307 | 1 | — | 0120-giac-3.js |
| fadesIn | 8308 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8321 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8330 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8360 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8411 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8412 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8420 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8455 | 1 | — | 0120-giac-3.js |
| historyMenu | 8456 | 93 | — | 0120-giac-3.js |
| functionOfX | 8552 | 8 | — | 0120-giac-3.js |
| outerParens | 8561 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8580 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8639 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8649 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8659 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8672 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8676 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8688 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8690 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8703 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8706 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8726 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8732 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8733 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8740 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8770 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8771 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8775 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8793 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8911 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8958 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9144 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9206 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9238 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9259 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10373 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10387 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10390 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10396 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10397 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10414 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10418 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10419 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10431 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10441 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10503 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10543 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10672 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10714 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10721 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10722 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10734 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10735 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10736 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10737 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10743 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10769 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10777 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10843 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10885 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10894 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10903 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10912 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10922 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10936 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10952 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10957 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10969 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10970 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10972 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10975 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10981 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10994 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10995 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10997 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11004 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11022 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11033 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11038 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11052 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11068 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11082 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11083 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11132 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11134 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11177 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11195 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11203 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11224 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11225 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11238 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11254 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11288 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11302 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11309 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11310 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11322 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11327 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11487 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11497 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11515 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11524 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11545 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11551 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11572 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11578 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11588 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11603 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11635 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11640 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11679 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11709 | 4 | — | 0150-a-line-of-the.js |
| layers | 11713 | 17 | — | 0150-a-line-of-the.js |
| panel | 11732 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11777 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11850 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11858 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11879 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11884 | 14 | — | 0160-examples.js |
| runStarter | 11898 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11908 | 1 | — | 0160-examples.js |
| useExample | 12050 | 5 | — | 0160-examples.js |
| openExamples | 12055 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12089 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12129 | 7 | — | 0170-catalogs.js |
| catName | 12173 | 1 | — | 0170-catalogs.js |
| openCatalog | 12292 | 73 | — | 0170-catalogs.js |
| localName | 12370 | 6 | — | 0170-catalogs.js |
| catalogRow | 12376 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12417 | 11 | — | 0170-catalogs.js |
| useItem | 12428 | 5 | — | 0170-catalogs.js |
| unitText | 12470 | 5 | — | 0170-catalogs.js |
| loadSugData | 12475 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12482 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12510 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12526 | 15 | — | 0170-catalogs.js |
| unitsIn | 12543 | 14 | — | 0170-catalogs.js |
| unitNote | 12557 | 1 | — | 0170-catalogs.js |
| conversionChips | 12592 | 13 | — | 0170-catalogs.js |
| nameChips | 12607 | 40 | — | 0170-catalogs.js |
| unitCategory | 12648 | 4 | — | 0170-catalogs.js |
| showSuggest | 12652 | 11 | — | 0170-catalogs.js |
| applySuggest | 12664 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12685 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12727 | 62 | — | 0170-catalogs.js |
| argContext | 12795 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12813 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12849 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12877 | 1 | — | 0180-plot.js |
| topParts | 12879 | 12 | — | 0180-plot.js |
| topEquals | 12892 | 9 | — | 0180-plot.js |
| polarText | 12902 | 1 | — | 0180-plot.js |
| lineItems | 12904 | 28 | — | 0180-plot.js |
| equal2dKey | 12936 | 1 | — | 0180-plot.js |
| equal2dFor | 12937 | 9 | — | 0180-plot.js |
| plotItems | 12946 | 7 | — | 0180-plot.js |
| itemDefines | 12956 | 1 | — | 0180-plot.js |
| boxKind | 12971 | 1 | — | 0180-plot.js |
| tRange | 12973 | 1 | — | 0180-plot.js |
| sampleCurve | 12975 | 27 | — | 0180-plot.js |
| marchCells | 13004 | 48 | — | 0180-plot.js |
| gridAxis | 13052 | 1 | — | 0180-plot.js |
| computeImplicit | 13054 | 50 | — | 0180-plot.js |
| implicitWindow | 13105 | 8 | — | 0180-plot.js |
| shownExpr | 13116 | 1 | — | 0180-plot.js |
| setItems | 13117 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13157 | 1 | — | 0190-sliders.js |
| sliderLetters | 13159 | 10 | — | 0190-sliders.js |
| withSliders | 13170 | 4 | — | 0190-sliders.js |
| sliderOf | 13177 | 9 | — | 0190-sliders.js |
| sliderSet | 13186 | 5 | — | 0190-sliders.js |
| sliderValues | 13191 | 5 | — | 0190-sliders.js |
| sliderShown | 13196 | 1 | — | 0190-sliders.js |
| sliderBox | 13199 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13327 | 22 | — | 0190-sliders.js |
| sliderGif | 13351 | 39 | — | 0190-sliders.js |
| frameWithBand | 13391 | 12 | — | 0190-sliders.js |
| closedCurve | 13405 | 6 | — | 0190-sliders.js |
| selfCrossings | 13417 | 35 | — | 0190-sliders.js |
| crossesItself | 13452 | 38 | — | 0190-sliders.js |
| overlapShare | 13493 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13529 | 1 | — | 0190-sliders.js |
| curveValue | 13530 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13546 | 23 | — | 0190-sliders.js |
| computeCurves | 13569 | 12 | — | 0190-sliders.js |
| curvesBox | 13582 | 8 | — | 0190-sliders.js |
| drawCurves | 13590 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13610 | 10 | — | 0190-sliders.js |
| openPlot | 13620 | 207 | — | 0190-sliders.js |
| openPlotWith | 13835 | 30 | — | 0190-sliders.js |
| askEngine | 13870 | 4 | — | 0190-sliders.js |
| askNumber | 13879 | 4 | — | 0190-sliders.js |
| askText | 13885 | 1 | — | 0190-sliders.js |
| withoutC | 13889 | 8 | — | 0190-sliders.js |
| applyPending | 13898 | 45 | — | 0190-sliders.js |
| compute | 13943 | 98 | — | 0190-sliders.js |
| autoView | 14041 | 50 | — | 0190-sliders.js |
| ctlRoom | 14092 | 4 | — | 0190-sliders.js |
| withoutRoom | 14097 | 5 | — | 0190-sliders.js |
| gifRoom | 14103 | 5 | — | 0190-sliders.js |
| niceStep | 14108 | 6 | — | 0190-sliders.js |
| fmt | 14115 | 7 | — | 0190-sliders.js |
| gridValues | 14124 | 8 | — | 0190-sliders.js |
| viewOk | 14133 | 4 | — | 0190-sliders.js |
| draw | 14137 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14248 | 27 | — | 0190-sliders.js |
| shortValue | 14277 | 10 | — | 0190-sliders.js |
| zoom | 14287 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14318 | 134 | — | 0190-sliders.js |
| showPoint | 14452 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14478 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14526 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14527 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14532 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14548 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14552 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14553 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14568 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14597 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14607 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14628 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14680 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14685 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14687 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14691 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14702 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14713 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14723 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14749 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14765 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14786 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14793 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14800 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14819 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14837 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14839 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14852 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14879 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14881 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14886 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14899 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14907 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14909 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14929 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14952 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14958 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14965 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14984 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15015 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15027 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15040 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15042 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15047 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15053 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15054 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15056 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15057 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15064 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15075 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15103 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15171 | 62 | — | 0230-area.js |
| syncAreaBox | 15234 | 8 | — | 0230-area.js |
| setAreaOpen | 15244 | 11 | — | 0230-area.js |
| revToggled | 15257 | 11 | — | 0230-area.js |
| revFailed | 15276 | 6 | — | 0230-area.js |
| revLit | 15282 | 1 | — | 0230-area.js |
| revTo3d | 15283 | 25 | — | 0230-area.js |
| revHint | 15310 | 13 | — | 0230-area.js |
| revReady | 15325 | 7 | — | 0230-area.js |
| buildShapes | 15336 | 27 | — | 0230-area.js |
| buildShapes2d | 15363 | 1 | — | 0230-area.js |
| drawShape2d | 15366 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15378 | 23 | — | 0230-area.js |
| areaG | 15401 | 1 | — | 0230-area.js |
| areaTyped | 15405 | 1 | — | 0230-area.js |
| areaPairChanged | 15406 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15478 | 16 | — | 0230-area.js |
| findCrossings | 15498 | 35 | — | 0230-area.js |
| crossingsOver | 15536 | 12 | — | 0230-area.js |
| niceNumber | 15550 | 14 | — | 0230-area.js |
| short | 15564 | 1 | — | 0230-area.js |
| splitRoots | 15566 | 8 | — | 0230-area.js |
| computeArea | 15577 | 11 | — | 0230-area.js |
| areaNotDrawn | 15589 | 10 | — | 0230-area.js |
| areaKey | 15600 | 4 | — | 0230-area.js |
| showAreaMode | 15604 | 7 | — | 0230-area.js |
| setAreaMode | 15611 | 11 | — | 0230-area.js |
| revealArea | 15623 | 9 | — | 0230-area.js |
| computeAreaOnly | 15633 | 75 | — | 0230-area.js |
| seriesY | 15710 | 11 | — | 0230-area.js |
| drawArea | 15721 | 88 | — | 0230-area.js |
| fmtK | 15810 | 5 | — | 0230-area.js |
| revState | 15816 | 4 | — | 0230-area.js |
| revUndoable | 15820 | 12 | — | 0230-area.js |
| revRestore | 15832 | 7 | — | 0230-area.js |
| revOpen | 15840 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15859 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15860 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15862 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15867 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15879 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15882 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15897 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15931 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15938 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15946 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15967 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15977 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15981 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16036 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16038 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16176 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16203 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16286 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16432 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16464 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16477 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16493 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16494 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16496 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16508 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16521 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16528 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16532 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16543 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16749 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16766 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16931 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16949 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16952 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16976 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16996 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17003 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17028 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17041 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17107 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17220 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17255 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17268 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17298 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17320 | 1 | — | 0260-volume.js |
| shapeTo3d | 17322 | 7 | — | 0260-volume.js |
| buildVolume3d | 17329 | 143 | — | 0260-volume.js |
| volumeAuto | 17474 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17486 | 6 | — | 0260-volume.js |
| drawSphere | 17494 | 26 | — | 0260-volume.js |
| clearVolume | 17521 | 8 | — | 0260-volume.js |
| setVolumeShade | 17531 | 15 | — | 0260-volume.js |
| solidNow | 17554 | 7 | — | 0260-volume.js |
| showSolidValues | 17561 | 17 | — | 0260-volume.js |
| solidRefresh | 17579 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17584 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17591 | 30 | — | 0260-volume.js |
| volumeSetup | 17622 | 10 | — | 0260-volume.js |
| realRegion | 17642 | 10 | — | 0260-volume.js |
| findRealRegion | 17652 | 58 | — | 0260-volume.js |
| signChanges | 17711 | 9 | — | 0260-volume.js |
| polar | 17720 | 1 | — | 0260-volume.js |
| regionExpr | 17723 | 6 | — | 0260-volume.js |
| regionNumeric | 17731 | 10 | — | 0260-volume.js |
| regionDigits | 17742 | 1 | — | 0260-volume.js |
| regionExact | 17748 | 1 | — | 0260-volume.js |
| regionIntegral | 17751 | 9 | — | 0260-volume.js |
| aboutValue | 17761 | 1 | — | 0260-volume.js |
| computeVolume | 17764 | 32 | — | 0260-volume.js |
| encOffer | 17799 | 9 | — | 0260-volume.js |
| computeSurface | 17810 | 64 | — | 0260-volume.js |
| encD | 17897 | 1 | — | 0260-volume.js |
| encGrid | 17899 | 5 | — | 0260-volume.js |
| encParts | 17905 | 22 | — | 0260-volume.js |
| encEdge | 17929 | 14 | — | 0260-volume.js |
| nearSimples | 17944 | 12 | — | 0260-volume.js |
| nearSimple | 17956 | 1 | — | 0260-volume.js |
| shiftSq | 17958 | 1 | — | 0260-volume.js |
| encValues | 17960 | 1 | — | 0260-volume.js |
| encRound | 17962 | 39 | — | 0260-volume.js |
| encRect | 18003 | 33 | — | 0260-volume.js |
| encSum | 18038 | 28 | — | 0260-volume.js |
| encNumeric | 18068 | 6 | — | 0260-volume.js |
| encText | 18075 | 12 | — | 0260-volume.js |
| encExpr | 18089 | 13 | — | 0260-volume.js |
| encIntegral | 18104 | 20 | — | 0260-volume.js |
| encRegion | 18127 | 34 | — | 0260-volume.js |
| computeEnclosed | 18162 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18252 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18253 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18266 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18278 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18299 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18301 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18401 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18474 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18491 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18491 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18493 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18500 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18515 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18523 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18529 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18563 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18573 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18585 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18669 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18675 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18684 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18756 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18758 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18767 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18792 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18823 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18889 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18909 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18922 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18933 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18934 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18940 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18990 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18991 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18997 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19021 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19030 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19061 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19068 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19071 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19078 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19096 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19100 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19124 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19131 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19136 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19137 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19321 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19334 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19384 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19392 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19408 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19442 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19460 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19461 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19468 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19474 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19486 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19491 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19506 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19525 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19546 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19596 | 10 | — | 0290-3d-plot-1.js |
| labText | 19607 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19610 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19611 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19622 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19637 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19642 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19661 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19676 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19705 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19707 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19709 | 1 | — | 0290-3d-plot-1.js |
| digits | 19711 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19721 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19725 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19732 | 29 | — | 0290-3d-plot-1.js |
| digText | 19762 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19771 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19773 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19775 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19779 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19791 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19871 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19880 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19896 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19903 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20076 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20103 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20132 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20153 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20165 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20178 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20191 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20249 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20252 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20281 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20359 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20390 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20431 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20476 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20483 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20489 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20498 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20503 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20509 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20510 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20511 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20515 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20516 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20517 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20525 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20577 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20601 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20658 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20688 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20719 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20743 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20750 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20805 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20812 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21023 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21042 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21085 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21088 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21089 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21091 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21095 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21101 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21216 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21265 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21285 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21420 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21433 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21490 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21611 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21776 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21819 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22019 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22040 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22042 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22053 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22072 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22103 | 1 | — | 0310-3d-plot-3.js |
| pp | 22105 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22108 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22115 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22125 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22132 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22170 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22210 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22218 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22225 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22255 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22257 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22264 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22281 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22295 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22370 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22485 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22555 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22584 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22637 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22662 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22721 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22733 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22985 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22989 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23772 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23785 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23806 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23837 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24057 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24058 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24060 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24069 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24070 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24072 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24075 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24076 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24082 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24093 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24094 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24107 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24140 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24154 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24174 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24197 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24221 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24242 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24257 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24277 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24303 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24313 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24337 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24350 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24376 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24913 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24919 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24921 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24940 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24998 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25002 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25008 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25016 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25028 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25234 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25237 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25240 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25241 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25242 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25268 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25275 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25287 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25296 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25316 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25339 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25345 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25349 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25368 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25406 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25450 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25484 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25486 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25487 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25493 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25495 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25507 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25520 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25532 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25543 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25562 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25575 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25597 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25604 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25616 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25621 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25666 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25694 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25709 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25746 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25814 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26034 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26059 | 14 | — | 0380-user-definitions.js |
| noteNames | 26074 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26093 | 8 | — | 0380-user-definitions.js |
| noArgument | 26102 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26103 | 27 | — | 0380-user-definitions.js |
| renameDef | 26134 | 9 | — | 0380-user-definitions.js |
| defsNow | 26144 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26150 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26166 | 1 | — | 0380-user-definitions.js |
| openDefs | 26167 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26313 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26321 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26340 | 9 | — | 0390-exchange-rates.js |
| openRates | 26349 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26383 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26393 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26394 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26403 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26414 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26424 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26468 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26489 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26501 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26514 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26527 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26528 | 28 | — | 0400-history-search-selection.js |
| selKey | 26561 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26562 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26586 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26611 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26619 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26648 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26656 | 12 | — | 0400-history-search-selection.js |
| selMore | 26668 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26741 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26746 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26758 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26759 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26775 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26784 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26809 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26834 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26848 | 7 | — | 0410-memory-keys.js |
| showMemory | 26855 | 10 | — | 0410-memory-keys.js |
| memOp | 26871 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26888 | 3 | — | 0410-memory-keys.js |
| memAdd | 26891 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26952 | 9 | — | 0420-what-is-new.js |
| NEWS_221 | 26961 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26966 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26983 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26993 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26999 | 5 | — | 0420-what-is-new.js |
| closeNews | 27006 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27007 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27063 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27086 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27087 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27090 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27101 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27103 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27132 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27142 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27147 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27156 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27206 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27208 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27224 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27233 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27242 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27260 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27282 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27300 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27309 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27326 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27329 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27335 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27344 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27354 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27365 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27389 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27410 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27411 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27425 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27431 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27437 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27452 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27556 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27563 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27591 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27597 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27606 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27613 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27620 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27622 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27628 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27633 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27638 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27639 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27640 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27649 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27654 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27665 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27672 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27696 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27699 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27716 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27747 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27754 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27757 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27760 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27764 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27775 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27794 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28013 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28031 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28033 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28041 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28044 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28053 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28060 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28067 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28095 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28096 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28100 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28112 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28126 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28188 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28221 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28309 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28322 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28355 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28419 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28421 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28459 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28466 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28468 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28469 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28471 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28471 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28473 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28475 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28478 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28482 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28482 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28484 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28485 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28486 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28488 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28490 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28503 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28507 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28508 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28512 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28571 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28581 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28591 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28689 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28763 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28812 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28886 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28926 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28932 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28990 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28997 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28999 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29019 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29020 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29021 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29023 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29026 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29027 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29073 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29088 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29092 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29098 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29104 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29150 | 1 | — | 0450-conversion.js |
| fuelFrom | 29151 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29154 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29173 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29175 | 5 | — | 0460-statistics-1.js |
| statNum | 29181 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29196 | 5 | — | 0460-statistics-1.js |
| statVal | 29205 | 4 | — | 0460-statistics-1.js |
| statPlain | 29217 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29228 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29240 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29252 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29265 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29272 | 4 | — | 0460-statistics-1.js |
| statMedian | 29282 | 1 | — | 0460-statistics-1.js |
| statSum | 29286 | 5 | — | 0460-statistics-1.js |
| statOne | 29292 | 17 | — | 0460-statistics-1.js |
| allSame | 29312 | 1 | — | 0460-statistics-1.js |
| statLine | 29315 | 17 | — | 0460-statistics-1.js |
| statR2 | 29334 | 10 | — | 0460-statistics-1.js |
| statModels | 29345 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29462 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29475 | 21 | — | 0460-statistics-1.js |
| slipKey | 29524 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29526 | 155 | — | 0460-statistics-1.js |
| importDecode | 29696 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29713 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29734 | 7 | — | 0460-statistics-1.js |
| importParse | 29742 | 33 | — | 0460-statistics-1.js |
| importFailText | 29775 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29786 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29801 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29876 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29900 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29906 | 2 | — | 0460-statistics-1.js |
| noteWord | 29910 | 1 | — | 0460-statistics-1.js |
| noteUses | 29912 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29926 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30600 | 9 | — | 0460-statistics-1.js |
| DISTS | 30610 | 7 | — | 0460-statistics-1.js |
| distCheck | 30619 | 7 | — | 0460-statistics-1.js |
| distPdf | 30627 | 14 | — | 0460-statistics-1.js |
| distMoments | 30662 | 7 | — | 0470-statistics-2.js |
| distRange | 30669 | 8 | — | 0470-statistics-2.js |
| distExpr | 30683 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30700 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30743 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30771 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30787 | 8 | — | 0470-statistics-2.js |
| tickNum | 30795 | 1 | — | 0470-statistics-2.js |
| binStep | 30799 | 10 | — | 0470-statistics-2.js |
| statPoly | 30810 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30831 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30833 | 1 | — | 0470-statistics-2.js |
| statsNow | 30839 | 1 | — | 0470-statistics-2.js |
| statsWith | 30846 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30858 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30881 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30895 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31633 | 5 | — | 0470-statistics-2.js |
| convertPane | 31640 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31647 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32059 | 1 | — | 0480-tools-1.js |
| toolMatches | 32060 | 6 | — | 0480-tools-1.js |
| toolTexts | 32071 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32084 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32093 | 4 | — | 0480-tools-1.js |
| toolMoment | 32102 | 1 | — | 0480-tools-1.js |
| toolCopy | 32103 | 1 | — | 0480-tools-1.js |
| toolKeep | 32104 | 1 | — | 0480-tools-1.js |
| toolMemo | 32106 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32107 | 1 | — | 0480-tools-1.js |
| itApi | 32108 | 8 | — | 0480-tools-1.js |
| loadCAD | 32117 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32123 | 4 | — | 0480-tools-1.js |
| cadApi | 32127 | 12 | — | 0480-tools-1.js |
| openCAD | 32139 | 4 | — | 0480-tools-1.js |
| pickCad | 32145 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32170 | 8 | — | 0480-tools-1.js |
| cadArrived | 32178 | 26 | — | 0480-tools-1.js |
| loadAR | 32205 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32208 | 4 | — | 0480-tools-1.js |
| arApi | 32214 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32221 | 3 | — | 0480-tools-1.js |
| loadTech | 32227 | 4 | — | 0480-tools-1.js |
| jsonOf | 32231 | 1 | — | 0480-tools-1.js |
| techApi | 32232 | 23 | — | 0480-tools-1.js |
| openTech | 32255 | 3 | — | 0480-tools-1.js |
| addToolLine | 32260 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32274 | 1 | — | 0480-tools-1.js |
| itKindOf | 32279 | 15 | — | 0480-tools-1.js |
| itWork | 32294 | 4 | — | 0480-tools-1.js |
| itPreview | 32299 | 8 | — | 0480-tools-1.js |
| itCommit | 32308 | 8 | — | 0480-tools-1.js |
| updateItBand | 32319 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32335 | 3 | — | 0480-tools-1.js |
| useTool | 32338 | 11 | — | 0480-tools-1.js |
| toolRow | 32349 | 5 | — | 0480-tools-1.js |
| openTools | 32354 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32420 | 2 | — | 0480-tools-1.js |
| PV | 32423 | 23 | — | 0480-tools-1.js |
| PHYS | 32448 | 144 | — | 0480-tools-1.js |
| sigDigits | 32593 | 8 | — | 0480-tools-1.js |
| sigRound | 32603 | 13 | — | 0480-tools-1.js |
| unitShow | 32617 | 1 | — | 0480-tools-1.js |
| supNum | 32618 | 1 | — | 0480-tools-1.js |
| unitDim | 32621 | 8 | — | 0480-tools-1.js |
| ownPut | 32631 | 7 | — | 0480-tools-1.js |
| closedExpr | 32641 | 1 | — | 0480-tools-1.js |
| physValue | 32642 | 15 | — | 0480-tools-1.js |
| physParse | 32658 | 6 | — | 0480-tools-1.js |
| physSolve | 32665 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32706 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32903 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32904 | 1 | — | 0480-tools-1.js |
| prRng | 32907 | 5 | — | 0480-tools-1.js |
| prGcd | 32912 | 1 | — | 0480-tools-1.js |
| prQ | 32913 | 1 | — | 0480-tools-1.js |
| prQtext | 32914 | 1 | — | 0480-tools-1.js |
| prPoly | 32917 | 9 | — | 0480-tools-1.js |
| prMake | 32927 | 75 | — | 0480-tools-1.js |
| prSteps | 33003 | 1 | — | 0480-tools-1.js |
| prAsk | 33004 | 6 | — | 0480-tools-1.js |
| prAnswer | 33011 | 8 | — | 0480-tools-1.js |
| prParts | 33020 | 7 | — | 0480-tools-1.js |
| prJudge | 33028 | 23 | — | 0480-tools-1.js |
| prHint | 33052 | 11 | — | 0480-tools-1.js |
| prRedo | 33063 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33064 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33065 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33069 | 2 | — | 0480-tools-1.js |
| prIsIT | 33071 | 1 | — | 0480-tools-1.js |
| prSub | 33072 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33073 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33074 | 76 | — | 0480-tools-1.js |
| prAskIT | 33150 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33176 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33188 | 18 | — | 0480-tools-1.js |
| prHintIT | 33207 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33235 | 32 | — | 0480-tools-1.js |
| itGoName | 33383 | 6 | — | 0490-tools-2.js |
| itGo | 33389 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33394 | 23 | — | 0490-tools-2.js |
| openITIndex | 33417 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33431 | 13 | — | 0490-tools-2.js |
| prPrint | 33444 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33454 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33564 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33648 | 1 | — | 0490-tools-2.js |
| cardOf | 33657 | 1 | — | 0490-tools-2.js |
| levelName | 33658 | 1 | — | 0490-tools-2.js |
| openLearn | 33659 | 30 | — | 0490-tools-2.js |
| cardGraph | 33690 | 34 | — | 0490-tools-2.js |
| cardExample | 33728 | 18 | — | 0490-tools-2.js |
| cardSection | 33746 | 1 | — | 0490-tools-2.js |
| symLearned | 33763 | 1 | — | 0490-tools-2.js |
| symDictInto | 33764 | 26 | — | 0490-tools-2.js |
| symExample | 33794 | 7 | — | 0490-tools-2.js |
| symSlider | 33802 | 25 | — | 0490-tools-2.js |
| openSymCard | 33828 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33855 | 33 | — | 0490-tools-2.js |
| openCard | 33889 | 34 | — | 0490-tools-2.js |
| autoArgs | 33924 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33934 | 27 | — | 0490-tools-2.js |
| keyWhere | 33965 | 8 | — | 0490-tools-2.js |
| howShown | 33973 | 1 | — | 0490-tools-2.js |
| howGo | 33974 | 1 | — | 0490-tools-2.js |
| howRow | 33975 | 9 | — | 0490-tools-2.js |
| cardForLine | 33985 | 24 | — | 0490-tools-2.js |
| cardKeys | 34010 | 1 | — | 0490-tools-2.js |
| cardHow | 34015 | 7 | — | 0490-tools-2.js |
| lsE | 34023 | 1 | — | 0490-tools-2.js |
| lsS | 34024 | 1 | — | 0490-tools-2.js |
| ownText | 34026 | 1 | — | 0490-tools-2.js |
| lessonFill | 34037 | 10 | — | 0490-tools-2.js |
| prHow | 34049 | 1 | — | 0490-tools-2.js |
| unitSheet | 34052 | 10 | — | 0490-tools-2.js |
| newestLine | 34065 | 1 | — | 0490-tools-2.js |
| openToolId | 34066 | 1 | — | 0490-tools-2.js |
| open3dTry | 34067 | 7 | — | 0490-tools-2.js |
| needLine | 34074 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34075 | 36 | — | 0490-tools-2.js |
| openAppCard | 34111 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34130 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34135 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34143 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34155 | 8 | — | 0500-lists.js |
| openLists | 34163 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34173 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34240 | 2 | — | 0510-result-actions.js |
| copyActs | 34242 | 1 | — | 0510-result-actions.js |
| valueSheet | 34243 | 6 | — | 0510-result-actions.js |
| resultSheet | 34257 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34270 | 7 | — | 0510-result-actions.js |
| keepResult | 34284 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34458 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34666 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34706 | 1 | — | 0520-settings.js |
| updateChips | 34707 | 14 | — | 0520-settings.js |
| fitBar | 34727 | 8 | — | 0520-settings.js |
| fitEntry | 34749 | 12 | — | 0520-settings.js |
| fieldInSight | 34762 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34772 | 10 | — | 0520-settings.js |
| precisionSheet | 34783 | 14 | — | 0520-settings.js |
| cycle | 34797 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34823 | 5 | — | 0530-about.js |
| shareApp | 34829 | 6 | — | 0530-about.js |
| sendFeedback | 34837 | 9 | — | 0530-about.js |
| openAbout | 34846 | 51 | — | 0530-about.js |
| loadLicenses | 34898 | 10 | — | 0530-about.js |
| openLicenses | 34908 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34938 | 1 | — | 0540-pro.js |
| proPrompt | 34944 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34981 | 5 | — | 0540-pro.js |
| openTerms | 34989 | 1 | — | 0540-pro.js |
| cautionLine | 34995 | 4 | — | 0540-pro.js |
| joinSentences | 35000 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35005 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35017 | 1 | — | 0540-pro.js |
| PRO_LINE | 35019 | 24 | — | 0540-pro.js |
| PRO_INFO | 35044 | 32 | — | 0540-pro.js |
| proFeatures | 35080 | 7 | — | 0540-pro.js |
| proIco | 35110 | 6 | — | 0540-pro.js |
| freeFeatures | 35117 | 6 | — | 0540-pro.js |
| openPro | 35123 | 7 | — | 0540-pro.js |
| proStrip | 35134 | 18 | — | 0540-pro.js |
| fillPro | 35152 | 78 | — | 0540-pro.js |
| buyPro | 35230 | 4 | — | 0540-pro.js |
| restorePro | 35234 | 5 | — | 0540-pro.js |
| proChanged | 35240 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35256 | 30 | — | 0550-export.js |
| plainNumber | 35291 | 4 | — | 0550-export.js |
| clearHistImport | 35303 | 4 | histImport | 0550-export.js |
| importHistory | 35307 | 6 | histImport | 0550-export.js |
| csvContext | 35328 | 6 | — | 0550-export.js |
| readContext | 35334 | 13 | — | 0550-export.js |
| mapSnapshot | 35347 | 1 | — | 0550-export.js |
| fitFormOk | 35352 | 1 | — | 0550-export.js |
| histArith | 35353 | 1 | — | 0550-export.js |
| histValueOk | 35354 | 1 | — | 0550-export.js |
| saysExact | 35357 | 1 | — | 0550-export.js |
| keptValueOk | 35358 | 1 | — | 0550-export.js |
| histDec | 35366 | 1 | — | 0550-export.js |
| histKindCell | 35374 | 1 | — | 0550-export.js |
| histValueCell | 35381 | 1 | — | 0550-export.js |
| histSolFits | 35384 | 9 | — | 0550-export.js |
| histValueFits | 35396 | 21 | — | 0550-export.js |
| histToolFromFile | 35421 | 15 | — | 0550-export.js |
| exprForm | 35440 | 1 | — | 0550-export.js |
| histKeyExpr | 35441 | 1 | — | 0550-export.js |
| histFromComma | 35443 | 7 | — | 0550-export.js |
| histFromFile | 35454 | 6 | — | 0550-export.js |
| histExprFromFile | 35463 | 4 | — | 0550-export.js |
| histMinute | 35469 | 1 | — | 0550-export.js |
| histFileSame | 35482 | 23 | — | 0550-export.js |
| histAnswerKey | 35508 | 6 | — | 0550-export.js |
| histSameLine | 35517 | 2 | — | 0550-export.js |
| renumberRead | 35523 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35538 | 6 | — | 0550-export.js |
| parseHistoryFile | 35545 | 92 | — | 0550-export.js |
| histCsvKey | 35662 | 1 | — | 0550-export.js |
| readHistoryFile | 35671 | 85 | histPinned | 0550-export.js |
| historyFileText | 35760 | 1 | — | 0550-export.js |
| exportHistory | 35763 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35794 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35799 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35807 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35817 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35823 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35832 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35850 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35880 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35903 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35910 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35945 | 7 | — | 0570-back-pause.js |
| resetKeys | 35956 | 5 | — | 0570-back-pause.js |
| resetSheet | 35961 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35986 | 12 | — | 0570-back-pause.js |
| undoReady | 36000 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36004 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36006 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36009 | 7 | — | 0570-back-pause.js |
| resetAll | 36016 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36046 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36055 | 23 | — | 0570-back-pause.js |
| defsOf | 36078 | 1 | — | 0570-back-pause.js |
| namesGone | 36080 | 10 | — | 0570-back-pause.js |
| putBackLater | 36093 | 7 | — | 0570-back-pause.js |
| lostSheet | 36102 | 10 | — | 0570-back-pause.js |
| resetUndo | 36112 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36173 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36182 | 4 | — | 0570-back-pause.js |
| plainObj | 36186 | 1 | — | 0570-back-pause.js |
| keptInner | 36188 | 1 | — | 0570-back-pause.js |
| nameOk | 36190 | 1 | — | 0570-back-pause.js |
| textOk | 36191 | 1 | — | 0570-back-pause.js |
| defVarOk | 36192 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36193 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36196 | 2 | — | 0570-back-pause.js |
| backupValue | 36199 | 57 | — | 0570-back-pause.js |
| backupCheck | 36259 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36308 | 4 | — | 0570-back-pause.js |
| utf8Size | 36333 | 10 | — | 0570-back-pause.js |
| megabytes | 36343 | 1 | — | 0570-back-pause.js |
| groupedInt | 36344 | 1 | — | 0570-back-pause.js |
| backupOver | 36346 | 35 | — | 0570-back-pause.js |
| backupData | 36382 | 24 | — | 0570-back-pause.js |
| backupExport | 36406 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36443 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36457 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36475 | 13 | — | 0570-back-pause.js |
| backupArrived | 36489 | 7 | — | 0570-back-pause.js |
| backupSheet | 36497 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36527 | 1 | — | 0570-back-pause.js |
| defineEach | 36529 | 13 | — | 0570-back-pause.js |
| backupApply | 36542 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36593 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36594 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36627 | 3 | — | 0580-boot.js |
| activeSkin | 36630 | 1 | — | 0580-boot.js |
| skinFace | 36632 | 6 | — | 0580-boot.js |
| openSettingAt | 36639 | 8 | — | 0580-boot.js |
| openThemes | 36648 | 5 | — | 0580-boot.js |
| closeSkinTip | 36658 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36659 | 21 | skinTip | 0580-boot.js |
| tellBars | 36683 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36693 | 7 | — | 0580-boot.js |
| addKeyHint | 36701 | 4 | — | 0580-boot.js |
| syncKeyHints | 36705 | 6 | — | 0580-boot.js |
| fitKeyHints | 36713 | 13 | — | 0580-boot.js |
| applyTheme | 36727 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36758 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36782 | 20 | — | 0580-boot.js |
| chooseLanguage | 36805 | 5 | — | 0580-boot.js |
| langAutoLabel | 36811 | 5 | — | 0580-boot.js |
| langAutoNote | 36816 | 1 | — | 0580-boot.js |
| setLanguage | 36817 | 25 | — | 0580-boot.js |
| boot | 36866 | 29 | — | 0580-boot.js |
| startupMark | 36900 | 8 | — | 0580-boot.js |
| startEngine | 36908 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
