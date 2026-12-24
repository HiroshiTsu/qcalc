# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,260、ページの関数の一番上の関数 1,723、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24140 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32198 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31229 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25556 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5477 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23884 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 32954 | 224 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 26998 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29048 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14245 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35707 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17595 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26211 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22969 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9354 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34012 | 189 | tools | 0480-tools-1.js |
| build3d | 20277 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21962 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21047 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17818 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22761 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11771 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30829 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27367 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17074 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 33761 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17338 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18382 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4932 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 14948 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11940 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1819 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2816 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29282 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1641 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11095 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1826 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27548 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8471 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2781 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27688 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31102 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1823 | 53 | 2 | keepLine, releaseKept |
| histSel | 1801 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1828 | 8 | 2 | liveCell, liveCellOff |
| page | 2110 | 7 | 2 | setPage, settingsChanged |
| sugData | 12987 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1803 | 5 | 2 | memAdd, memOp |
| backupTip | 37887 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1801 | 4 | 2 | closeNews, showNews |
| fromBand | 1829 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5425 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5425 | 3 | 2 | commit, commitWork |
| skinTip | 37952 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1801 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1828 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1899 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1827 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5425 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12378 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12987 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36590 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3522 | 11 | 1 | startEngine |
| ansNos | 1659 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1842 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 28474 | 4 | 1 | digitsMark |
| histReveal | 1832 | 3 | 1 | revealHistLine |
| pinch | 1959 | 3 | 1 | bindPinch |
| engineName | 36104 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1827 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2691 | 2 | 1 | rpnPaint |
| previewTimer | 3522 | 2 | 1 | exprChanged |
| busyTimer | 5425 | 2 | 1 | commitWork |
| flashTimer | 5770 | 2 | 1 | flashRecorded |
| iRad | 15354 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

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
| toDisplay | 1028 | 1 | — | 0050-number-format.js |
| answerDisplay | 1030 | 1 | — | 0050-number-format.js |
| withSigns | 1031 | 7 | — | 0050-number-format.js |
| displayed | 1038 | 8 | — | 0050-number-format.js |
| mathSource | 1063 | 13 | — | 0050-number-format.js |
| commaMath | 1077 | 17 | — | 0050-number-format.js |
| decSign | 1095 | 1 | — | 0050-number-format.js |
| digitSpaces | 1107 | 27 | — | 0050-number-format.js |
| groupedRun | 1137 | 11 | — | 0050-number-format.js |
| barsProblem | 1151 | 5 | — | 0050-number-format.js |
| formatProblem | 1157 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1205 | 8 | — | 0060-pro.js |
| proOffered | 1213 | 1 | — | 0060-pro.js |
| hasPro | 1214 | 1 | — | 0060-pro.js |
| proGate | 1285 | 6 | — | 0060-pro.js |
| maxPrecision | 1291 | 1 | — | 0060-pro.js |
| try3dLeft | 1301 | 4 | — | 0060-pro.js |
| can3d | 1305 | 1 | — | 0060-pro.js |
| may3d | 1307 | 1 | — | 0060-pro.js |
| open3dOk | 1309 | 6 | — | 0060-pro.js |
| startTry3d | 1315 | 6 | — | 0060-pro.js |
| endTry3d | 1322 | 7 | — | 0060-pro.js |
| showTry3d | 1329 | 1 | — | 0060-pro.js |
| trycadLeft | 1334 | 1 | — | 0060-pro.js |
| trycadMark | 1338 | 1 | — | 0060-pro.js |
| trycadWasOn | 1339 | 1 | — | 0060-pro.js |
| cadOk | 1340 | 12 | — | 0060-pro.js |
| endTrycad | 1352 | 6 | — | 0060-pro.js |
| left3d | 1360 | 6 | — | 0060-pro.js |
| reviewApi | 1390 | 4 | — | 0060-pro.js |
| reviewRec | 1394 | 1 | — | 0060-pro.js |
| installTime | 1402 | 6 | — | 0060-pro.js |
| reviewWhy | 1409 | 22 | — | 0060-pro.js |
| reviewMoment | 1432 | 6 | — | 0060-pro.js |
| askReview | 1438 | 6 | — | 0060-pro.js |
| reviewNote | 1444 | 1 | — | 0060-pro.js |
| noteUse | 1450 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1455 | 9 | — | 0060-pro.js |
| reviewDone | 1465 | 7 | — | 0060-pro.js |
| decimalsOnly | 1479 | 1 | — | 0060-pro.js |
| optsFor | 1480 | 4 | — | 0060-pro.js |
| addNotes | 1487 | 4 | — | 0060-pro.js |
| exactBeside | 1494 | 4 | — | 0060-pro.js |
| plainerForms | 1498 | 18 | — | 0060-pro.js |
| engineOpts | 1516 | 7 | — | 0060-pro.js |
| timeLimit | 1546 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1564 | 14 | — | 0070-history.js |
| histLineCheck | 1606 | 16 | — | 0070-history.js |
| validAnsNo | 1622 | 1 | — | 0070-history.js |
| histNoOf | 1640 | 1 | — | 0070-history.js |
| numberLines | 1643 | 6 | histNo | 0070-history.js |
| ansSkip | 1658 | 1 | — | 0070-history.js |
| setAnsNos | 1667 | 4 | ansNos | 0070-history.js |
| ansOf | 1673 | 13 | — | 0070-history.js |
| ansFollowHistory | 1688 | 9 | — | 0070-history.js |
| ansOfNow | 1698 | 7 | — | 0070-history.js |
| keepAsAns | 1707 | 15 | — | 0070-history.js |
| ansAgain | 1722 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1745 | 6 | — | 0070-history.js |
| ansNowAt | 1752 | 6 | — | 0070-history.js |
| toAsk | 1773 | 1 | — | 0070-history.js |
| askUses | 1774 | 16 | — | 0070-history.js |
| saveHistoryNow | 1791 | 1 | — | 0070-history.js |
| trimHistory | 1794 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1853 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1859 | 1 | — | 0080-elements-1.js |
| histUser | 1860 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1861 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1887 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1902 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1913 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1935 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1941 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1960 | 1 | — | 0080-elements-1.js |
| pinchApply | 1963 | 9 | — | 0080-elements-1.js |
| freezeLong | 1976 | 9 | — | 0080-elements-1.js |
| thawLong | 1985 | 1 | — | 0080-elements-1.js |
| bindPinch | 1986 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2096 | 1 | — | 0080-elements-1.js |
| makeKey | 2135 | 46 | — | 0080-elements-1.js |
| bindPress | 2184 | 25 | — | 0080-elements-1.js |
| openVarPop | 2212 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2224 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2230 | 1 | — | 0080-elements-1.js |
| symPage | 2234 | 23 | — | 0080-elements-1.js |
| symFields | 2258 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2275 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2321 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2344 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2345 | 12 | — | 0080-elements-1.js |
| foldKeys | 2364 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2380 | 35 | — | 0080-elements-1.js |
| setPage | 2415 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2428 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2441 | 9 | — | 0080-elements-1.js |
| progOn | 2461 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2462 | 4 | — | 0080-elements-1.js |
| progType | 2467 | 7 | — | 0080-elements-1.js |
| progInt | 2475 | 5 | — | 0080-elements-1.js |
| progParts | 2480 | 11 | — | 0080-elements-1.js |
| progBand | 2492 | 10 | progEl | 0080-elements-1.js |
| progSave | 2502 | 1 | — | 0080-elements-1.js |
| rpnClean | 2518 | 10 | — | 0080-elements-1.js |
| rpnItem | 2529 | 8 | — | 0080-elements-1.js |
| rpnLine | 2538 | 1 | — | 0080-elements-1.js |
| rpnFill | 2540 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2547 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2554 | 1 | — | 0080-elements-1.js |
| rpnSave | 2556 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2557 | 1 | — | 0080-elements-1.js |
| rpnKey | 2561 | 7 | — | 0080-elements-1.js |
| rpnArg | 2571 | 14 | — | 0080-elements-1.js |
| rpnWork | 2588 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2598 | 1 | — | 0080-elements-1.js |
| rpnTake | 2599 | 16 | — | 0080-elements-1.js |
| rpnOp | 2615 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2640 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2651 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2662 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2668 | 7 | — | 0080-elements-1.js |
| rpnShown | 2679 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2692 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2721 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2724 | 6 | — | 0080-elements-1.js |
| progRefresh | 2731 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2736 | 37 | — | 0080-elements-1.js |
| offerUndo | 2782 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2787 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2805 | 8 | — | 0080-elements-1.js |
| nfOpts | 2817 | 1 | — | 0080-elements-1.js |
| tgt | 2821 | 1 | — | 0080-elements-1.js |
| boxed | 2821 | 1 | — | 0080-elements-1.js |
| targetChanged | 2822 | 1 | — | 0080-elements-1.js |
| boxSelected | 2824 | 1 | — | 0080-elements-1.js |
| insert | 2827 | 34 | — | 0080-elements-1.js |
| naturalKey | 2866 | 17 | — | 0080-elements-1.js |
| naturalMove | 2885 | 11 | — | 0080-elements-1.js |
| mlOn | 2904 | 1 | — | 0080-elements-1.js |
| mlSetup | 2915 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2946 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2948 | 1 | — | 0080-elements-1.js |
| mlFromField | 2952 | 22 | — | 0080-elements-1.js |
| mlPlain | 2974 | 5 | — | 0080-elements-1.js |
| mlChanged | 2981 | 9 | — | 0080-elements-1.js |
| mlText | 2990 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2991 | 2 | — | 0080-elements-1.js |
| mlWords | 2994 | 5 | — | 0080-elements-1.js |
| mlInsert | 3000 | 14 | — | 0080-elements-1.js |
| mlAction | 3015 | 8 | — | 0080-elements-1.js |
| action | 3023 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3113 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3232 | 14 | — | 0080-elements-1.js |
| autosize | 3246 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3268 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3275 | 15 | — | 0080-elements-1.js |
| revealX | 3290 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3313 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3348 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3349 | 17 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3383 | 1 | — | 0086-key-modes.js |
| kmParen | 3385 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3391 | 5 | — | 0086-key-modes.js |
| kmBuild | 3396 | 12 | — | 0086-key-modes.js |
| kmTitle | 3408 | 1 | — | 0086-key-modes.js |
| kmChoose | 3409 | 5 | — | 0086-key-modes.js |
| kmSet | 3414 | 4 | — | 0086-key-modes.js |
| kmSync | 3419 | 22 | — | 0086-key-modes.js |
| kmLeave | 3442 | 1 | — | 0086-key-modes.js |
| focusExpr | 3443 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3456 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3475 | 9 | — | 0090-elements-2.js |
| givenExpr | 3491 | 21 | — | 0090-elements-2.js |
| normalizeField | 3512 | 7 | — | 0090-elements-2.js |
| noteField | 3529 | 9 | — | 0090-elements-2.js |
| stepField | 3538 | 13 | — | 0090-elements-2.js |
| syncTyping | 3553 | 1 | — | 0090-elements-2.js |
| exprChanged | 3554 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3575 | 1 | — | 0090-elements-2.js |
| asRead | 3576 | 1 | — | 0090-elements-2.js |
| treeProblem | 3578 | 17 | — | 0090-elements-2.js |
| isOpen | 3596 | 1 | — | 0090-elements-2.js |
| updateMathView | 3600 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3633 | 9 | — | 0090-elements-2.js |
| mathMarks | 3645 | 9 | — | 0090-elements-2.js |
| naturalSource | 3658 | 8 | — | 0090-elements-2.js |
| revealAt | 3666 | 10 | — | 0090-elements-2.js |
| revealIn | 3677 | 5 | — | 0090-elements-2.js |
| inputNotes | 3714 | 75 | — | 0090-elements-2.js |
| withNotes | 3791 | 10 | — | 0090-elements-2.js |
| previewFor | 3803 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3828 | 9 | — | 0090-elements-2.js |
| previewRefs | 3840 | 9 | — | 0090-elements-2.js |
| runPreview | 3849 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3886 | 16 | — | 0090-elements-2.js |
| resultOf | 3904 | 1 | — | 0090-elements-2.js |
| shownText | 3905 | 6 | — | 0090-elements-2.js |
| displayResult | 3911 | 6 | — | 0090-elements-2.js |
| copyResultText | 3919 | 5 | — | 0090-elements-2.js |
| latexOf | 3927 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3961 | 20 | — | 0090-elements-2.js |
| ungroupText | 3983 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3989 | 4 | — | 0090-elements-2.js |
| resultText | 3993 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4004 | 40 | — | 0090-elements-2.js |
| supText | 4057 | 1 | — | 0090-elements-2.js |
| topApprox | 4059 | 13 | — | 0090-elements-2.js |
| resultLines | 4073 | 7 | — | 0090-elements-2.js |
| hasUnits | 4081 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4087 | 7 | — | 0090-elements-2.js |
| numberNodes | 4097 | 41 | — | 0090-elements-2.js |
| plainInto | 4139 | 14 | — | 0090-elements-2.js |
| groupText | 4159 | 14 | — | 0090-elements-2.js |
| mathWords | 4177 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4241 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4272 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4309 | 7 | — | 0090-elements-2.js |
| showResult | 4316 | 20 | — | 0090-elements-2.js |
| showReply | 4336 | 1 | — | 0090-elements-2.js |
| fitLines | 4339 | 33 | — | 0090-elements-2.js |
| isMathWord | 4375 | 1 | — | 0090-elements-2.js |
| mathResult | 4378 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4589 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4590 | 6 | — | 0090-elements-2.js |
| argName | 4676 | 8 | — | 0090-elements-2.js |
| argNames | 4684 | 1 | — | 0090-elements-2.js |
| kindText | 4685 | 7 | — | 0090-elements-2.js |
| localMessage | 4694 | 16 | — | 0090-elements-2.js |
| sayable | 4718 | 1 | — | 0090-elements-2.js |
| POLE | 4719 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4720 | 1 | — | 0090-elements-2.js |
| typedCall | 4722 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4726 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4737 | 1 | — | 0100-giac-1.js |
| casKind | 4741 | 4 | — | 0100-giac-1.js |
| lateReply | 4745 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4747 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4760 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4761 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4771 | 7 | — | 0100-giac-1.js |
| casHint | 4779 | 13 | — | 0100-giac-1.js |
| casLoad | 4795 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4799 | 9 | — | 0100-giac-1.js |
| casFailText | 4810 | 1 | — | 0100-giac-1.js |
| casPlain | 4817 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4818 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4823 | 6 | — | 0100-giac-1.js |
| casChecks | 4832 | 1 | — | 0100-giac-1.js |
| casSame | 4833 | 1 | — | 0100-giac-1.js |
| casClose | 4833 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4834 | 1 | — | 0100-giac-1.js |
| casCheck | 4834 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4841 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4871 | 21 | — | 0100-giac-1.js |
| casAngled | 4897 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4903 | 16 | — | 0100-giac-1.js |
| casSigned | 4922 | 9 | — | 0100-giac-1.js |
| casTry | 4932 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5080 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5103 | 64 | — | 0100-giac-1.js |
| whyNone | 5168 | 6 | — | 0100-giac-1.js |
| topArgs | 5175 | 10 | — | 0100-giac-1.js |
| orderNote | 5187 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5190 | 1 | — | 0100-giac-1.js |
| engineForm | 5191 | 1 | — | 0100-giac-1.js |
| exactAgain | 5202 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5213 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5251 | 15 | — | 0100-giac-1.js |
| quantityName | 5266 | 1 | — | 0100-giac-1.js |
| dimText | 5268 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5280 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5285 | 25 | — | 0100-giac-1.js |
| showPreview | 5318 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5330 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5331 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5332 | 36 | — | 0100-giac-1.js |
| inchHint | 5371 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5382 | 1 | — | 0100-giac-1.js |
| symbolNote | 5385 | 21 | — | 0100-giac-1.js |
| inchNote | 5406 | 11 | — | 0100-giac-1.js |
| cutMessage | 5418 | 6 | — | 0100-giac-1.js |
| later | 5438 | 1 | — | 0100-giac-1.js |
| typedIn | 5439 | 1 | — | 0100-giac-1.js |
| commit | 5454 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5474 | 3 | — | 0100-giac-1.js |
| commitWork | 5477 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5762 | 1 | — | 0100-giac-1.js |
| keptStale | 5763 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5767 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5771 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5781 | 12 | — | 0100-giac-1.js |
| keepLine | 5793 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5834 | 20 | — | 0100-giac-1.js |
| releaseKept | 5856 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5888 | 1 | — | 0100-giac-1.js |
| keptCut | 5895 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5946 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5971 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5999 | 16 | — | 0100-giac-1.js |
| definitionMade | 6015 | 26 | — | 0100-giac-1.js |
| setInput | 6041 | 12 | — | 0100-giac-1.js |
| hasAns | 6059 | 1 | — | 0110-giac-2.js |
| ansResolved | 6060 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6081 | 7 | — | 0110-giac-2.js |
| announce | 6113 | 7 | — | 0110-giac-2.js |
| formBoxes | 6146 | 1 | — | 0110-giac-2.js |
| cfRow | 6148 | 1 | — | 0110-giac-2.js |
| cfCol | 6149 | 1 | — | 0110-giac-2.js |
| cfOp | 6150 | 1 | — | 0110-giac-2.js |
| cfBig | 6151 | 1 | — | 0110-giac-2.js |
| cfT | 6152 | 1 | — | 0110-giac-2.js |
| cfLbl | 6153 | 1 | — | 0110-giac-2.js |
| textWidth | 6253 | 1 | — | 0110-giac-2.js |
| cfTeX | 6255 | 1 | — | 0110-giac-2.js |
| renderTeX | 6256 | 4 | — | 0110-giac-2.js |
| scanBox | 6264 | 11 | — | 0110-giac-2.js |
| boxText | 6276 | 5 | — | 0110-giac-2.js |
| asUnknown | 6284 | 5 | — | 0110-giac-2.js |
| formUnknown | 6292 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6294 | 9 | — | 0110-giac-2.js |
| formVar | 6304 | 5 | — | 0110-giac-2.js |
| formValue | 6309 | 10 | — | 0110-giac-2.js |
| eqNames | 6320 | 4 | — | 0110-giac-2.js |
| countEq | 6324 | 1 | — | 0110-giac-2.js |
| formProblems | 6326 | 36 | — | 0110-giac-2.js |
| formMissing | 6363 | 9 | — | 0110-giac-2.js |
| openForm | 6373 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6496 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6558 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6582 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6632 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6636 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6671 | 7 | — | 0110-giac-2.js |
| showCellPos | 6678 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6683 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6712 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6722 | 1 | — | 0110-giac-2.js |
| buildEquations | 6723 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6757 | 2 | — | 0110-giac-2.js |
| removeEquation | 6759 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6770 | 6 | — | 0110-giac-2.js |
| eqSide | 6777 | 5 | — | 0110-giac-2.js |
| solveExpr | 6782 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6796 | 4 | — | 0110-giac-2.js |
| closeForm | 6800 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6812 | 4 | — | 0110-giac-2.js |
| focusBox | 6819 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6828 | 11 | — | 0110-giac-2.js |
| formEnter | 6842 | 17 | — | 0110-giac-2.js |
| formChanged | 6859 | 68 | — | 0110-giac-2.js |
| revealResult | 6931 | 14 | — | 0110-giac-2.js |
| formInsert | 6946 | 17 | — | 0110-giac-2.js |
| formCalculate | 6963 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6996 | 8 | — | 0110-giac-2.js |
| formRestore | 7004 | 8 | — | 0110-giac-2.js |
| formRemember | 7013 | 19 | — | 0110-giac-2.js |
| keepDraft | 7035 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7040 | 5 | — | 0110-giac-2.js |
| formStep | 7046 | 14 | — | 0110-giac-2.js |
| formClear | 7060 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7071 | 23 | — | 0110-giac-2.js |
| matrixCells | 7095 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7105 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7118 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7135 | 11 | — | 0110-giac-2.js |
| pasteValue | 7148 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7156 | 10 | — | 0110-giac-2.js |
| pastedValues | 7167 | 12 | — | 0110-giac-2.js |
| pasteText | 7181 | 6 | — | 0110-giac-2.js |
| clipApi | 7190 | 1 | — | 0110-giac-2.js |
| clipShow | 7193 | 4 | — | 0110-giac-2.js |
| clipLook | 7197 | 8 | — | 0110-giac-2.js |
| clipPaste | 7205 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7218 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7285 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7294 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7323 | 27 | — | 0110-giac-2.js |
| parseBlock | 7350 | 17 | — | 0110-giac-2.js |
| formPaste | 7367 | 42 | — | 0110-giac-2.js |
| splitTop | 7411 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7422 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7465 | 9 | — | 0110-giac-2.js |
| hasX | 7480 | 1 | — | 0110-giac-2.js |
| r6 | 7481 | 1 | — | 0110-giac-2.js |
| eqVars | 7482 | 4 | — | 0110-giac-2.js |
| formGraphable | 7486 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7506 | 12 | — | 0110-giac-2.js |
| around | 7518 | 1 | — | 0110-giac-2.js |
| pairText | 7519 | 1 | — | 0110-giac-2.js |
| formGraph | 7520 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7604 | 11 | — | 0120-giac-3.js |
| plotSystem | 7616 | 15 | — | 0120-giac-3.js |
| matrixRows | 7642 | 15 | — | 0120-giac-3.js |
| graphRoute | 7657 | 39 | — | 0120-giac-3.js |
| graphOf | 7696 | 23 | — | 0120-giac-3.js |
| graphLabel | 7720 | 2 | — | 0120-giac-3.js |
| plottable | 7727 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7736 | 1 | — | 0120-giac-3.js |
| beforeClose | 7738 | 4 | — | 0120-giac-3.js |
| selectBox | 7744 | 17 | — | 0120-giac-3.js |
| firstPart | 7763 | 1 | — | 0120-giac-3.js |
| referenceParts | 7777 | 1 | — | 0120-giac-3.js |
| referenceText | 7778 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7779 | 1 | — | 0120-giac-3.js |
| lineRefs | 7781 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7782 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7809 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7830 | 22 | — | 0120-giac-3.js |
| putAns | 7856 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7867 | 1 | — | 0120-giac-3.js |
| isOwnName | 7878 | 1 | — | 0120-giac-3.js |
| ansApart | 7879 | 1 | — | 0120-giac-3.js |
| ansFixed | 7880 | 12 | — | 0120-giac-3.js |
| ansNot | 7892 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7906 | 1 | — | 0120-giac-3.js |
| hasConstant | 7939 | 4 | — | 0120-giac-3.js |
| rowValue | 7944 | 9 | — | 0120-giac-3.js |
| insertText | 7956 | 1 | — | 0120-giac-3.js |
| wrapValue | 7957 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7960 | 7 | — | 0120-giac-3.js |
| roundHowText | 7968 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7974 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7980 | 1 | — | 0120-giac-3.js |
| sureZeros | 7985 | 5 | — | 0120-giac-3.js |
| farFrom | 7991 | 8 | — | 0120-giac-3.js |
| halfUlp | 8000 | 1 | — | 0120-giac-3.js |
| keptValue | 8008 | 9 | — | 0120-giac-3.js |
| applyUnc | 8019 | 1 | — | 0120-giac-3.js |
| settlePM | 8024 | 1 | — | 0120-giac-3.js |
| settleUnc | 8029 | 23 | — | 0120-giac-3.js |
| pmRight | 8069 | 1 | — | 0120-giac-3.js |
| lossKind | 8070 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8085 | 1 | — | 0120-giac-3.js |
| lossFound | 8089 | 18 | — | 0120-giac-3.js |
| settleLoss | 8109 | 35 | — | 0120-giac-3.js |
| lossPreview | 8146 | 6 | — | 0120-giac-3.js |
| decParts | 8154 | 1 | — | 0120-giac-3.js |
| sigDigits | 8156 | 1 | — | 0120-giac-3.js |
| roundSig | 8158 | 1 | — | 0120-giac-3.js |
| decAgree | 8160 | 1 | — | 0120-giac-3.js |
| curPrecision | 8162 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8166 | 1 | — | 0120-giac-3.js |
| ansBack | 8182 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8200 | 1 | — | 0120-giac-3.js |
| bigGet | 8206 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8209 | 1 | — | 0120-giac-3.js |
| bigTried | 8210 | 1 | — | 0120-giac-3.js |
| hpGet | 8211 | 1 | — | 0120-giac-3.js |
| selUnc | 8215 | 5 | — | 0120-giac-3.js |
| lineUsable | 8221 | 1 | — | 0120-giac-3.js |
| refApprox | 8223 | 7 | — | 0120-giac-3.js |
| refineRefs | 8234 | 36 | — | 0120-giac-3.js |
| askExact | 8276 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8284 | 10 | — | 0120-giac-3.js |
| knowSure | 8296 | 26 | — | 0120-giac-3.js |
| sureRefs | 8323 | 6 | — | 0120-giac-3.js |
| lineAgain | 8334 | 1 | — | 0120-giac-3.js |
| ungrouped | 8335 | 1 | — | 0120-giac-3.js |
| bigExact | 8336 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8377 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8389 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8395 | 4 | — | 0120-giac-3.js |
| insertResult | 8400 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8438 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8447 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8449 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8455 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8456 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8464 | 1 | — | 0120-giac-3.js |
| renderHistory | 8472 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8511 | 4 | — | 0120-giac-3.js |
| drawOlder | 8515 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8530 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8534 | 12 | — | 0120-giac-3.js |
| historyItem | 8547 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8610 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8636 | 16 | — | 0120-giac-3.js |
| oneItems | 8659 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8660 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8661 | 11 | — | 0120-giac-3.js |
| oneLines | 8672 | 14 | — | 0120-giac-3.js |
| edgeFade | 8688 | 6 | — | 0120-giac-3.js |
| fadeSel | 8698 | 1 | — | 0120-giac-3.js |
| fadesIn | 8699 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8712 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8724 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8755 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8807 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8808 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8816 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8851 | 1 | — | 0120-giac-3.js |
| historyMenu | 8852 | 93 | — | 0120-giac-3.js |
| functionOfX | 8948 | 8 | — | 0120-giac-3.js |
| outerParens | 8957 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8976 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9035 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9045 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9055 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9068 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9072 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9084 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9086 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9099 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9102 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9122 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9128 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9129 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9136 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9166 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9167 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9171 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9189 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9307 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9354 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9545 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9607 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9642 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9663 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10777 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10791 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10794 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10800 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10801 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10818 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10822 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10823 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10835 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10845 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10907 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10947 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11079 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11121 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11128 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11129 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11141 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11142 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11143 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11144 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11150 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11176 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11187 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11201 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11269 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11311 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11320 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11329 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11338 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11348 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11364 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11372 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11378 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11394 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11399 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11411 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11412 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11414 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11417 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11423 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11436 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11437 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11439 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11446 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11464 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11475 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11480 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11494 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11510 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11517 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11525 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11526 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11575 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11577 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11621 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11639 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11647 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11668 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11669 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11682 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11698 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11732 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11746 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11753 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11754 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11766 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11771 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11932 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11942 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11960 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11969 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11990 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11996 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12017 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12023 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12033 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12048 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12080 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12085 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12124 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12154 | 4 | — | 0150-a-line-of-the.js |
| layers | 12158 | 17 | — | 0150-a-line-of-the.js |
| panel | 12177 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12222 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12297 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12305 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12322 | 50 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12379 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12384 | 14 | — | 0160-examples.js |
| runStarter | 12398 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12408 | 1 | — | 0160-examples.js |
| useExample | 12550 | 5 | — | 0160-examples.js |
| openExamples | 12555 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12589 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12629 | 7 | — | 0170-catalogs.js |
| catName | 12673 | 1 | — | 0170-catalogs.js |
| openCatalog | 12826 | 68 | — | 0170-catalogs.js |
| localName | 12899 | 8 | — | 0170-catalogs.js |
| catalogRow | 12907 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 12947 | 6 | — | 0170-catalogs.js |
| argSep | 12955 | 1 | — | 0170-catalogs.js |
| syntaxText | 12956 | 9 | — | 0170-catalogs.js |
| functionTemplate | 12967 | 4 | — | 0170-catalogs.js |
| useItem | 12971 | 5 | — | 0170-catalogs.js |
| unitText | 13013 | 5 | — | 0170-catalogs.js |
| loadSugData | 13018 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13025 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13053 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13069 | 15 | — | 0170-catalogs.js |
| unitsIn | 13086 | 14 | — | 0170-catalogs.js |
| unitNote | 13100 | 1 | — | 0170-catalogs.js |
| conversionChips | 13139 | 13 | — | 0170-catalogs.js |
| nameChips | 13154 | 40 | — | 0170-catalogs.js |
| unitCategory | 13195 | 4 | — | 0170-catalogs.js |
| showSuggest | 13199 | 11 | — | 0170-catalogs.js |
| applySuggest | 13211 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13238 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13280 | 62 | — | 0170-catalogs.js |
| argContext | 13348 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13366 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13403 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13435 | 1 | — | 0180-plot.js |
| topParts | 13437 | 12 | — | 0180-plot.js |
| topEquals | 13450 | 9 | — | 0180-plot.js |
| polarText | 13460 | 1 | — | 0180-plot.js |
| lineItems | 13462 | 28 | — | 0180-plot.js |
| equal2dKey | 13494 | 1 | — | 0180-plot.js |
| equal2dFor | 13495 | 9 | — | 0180-plot.js |
| plotItems | 13504 | 7 | — | 0180-plot.js |
| itemDefines | 13514 | 1 | — | 0180-plot.js |
| boxKind | 13529 | 1 | — | 0180-plot.js |
| tRange | 13531 | 1 | — | 0180-plot.js |
| sampleCurve | 13533 | 28 | — | 0180-plot.js |
| marchCells | 13563 | 48 | — | 0180-plot.js |
| gridAxis | 13611 | 1 | — | 0180-plot.js |
| computeImplicit | 13613 | 50 | — | 0180-plot.js |
| implicitWindow | 13664 | 8 | — | 0180-plot.js |
| shownExpr | 13675 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13687 | 1 | — | 0190-sliders.js |
| fkLetters | 13690 | 4 | — | 0190-sliders.js |
| sliderLetters | 13694 | 10 | — | 0190-sliders.js |
| withSliders | 13705 | 4 | — | 0190-sliders.js |
| sliderOf | 13712 | 9 | — | 0190-sliders.js |
| sliderSet | 13721 | 5 | — | 0190-sliders.js |
| sliderValues | 13726 | 5 | — | 0190-sliders.js |
| sliderShown | 13731 | 1 | — | 0190-sliders.js |
| sliderBox | 13734 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13862 | 22 | — | 0190-sliders.js |
| sliderGif | 13886 | 39 | — | 0190-sliders.js |
| frameWithBand | 13926 | 12 | — | 0190-sliders.js |
| closedCurve | 13940 | 6 | — | 0190-sliders.js |
| selfCrossings | 13952 | 35 | — | 0190-sliders.js |
| crossesItself | 13987 | 40 | — | 0190-sliders.js |
| polarCover | 14036 | 42 | — | 0190-sliders.js |
| overlapShare | 14078 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14118 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14149 | 1 | — | 0190-sliders.js |
| curveValue | 14150 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14171 | 23 | — | 0190-sliders.js |
| computeCurves | 14194 | 12 | — | 0190-sliders.js |
| curvesBox | 14207 | 8 | — | 0190-sliders.js |
| drawCurves | 14215 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14235 | 10 | — | 0190-sliders.js |
| openPlot | 14245 | 212 | — | 0190-sliders.js |
| openPlotWith | 14465 | 30 | — | 0190-sliders.js |
| askEngine | 14500 | 4 | — | 0190-sliders.js |
| askNumber | 14509 | 4 | — | 0190-sliders.js |
| askText | 14515 | 1 | — | 0190-sliders.js |
| withoutC | 14519 | 8 | — | 0190-sliders.js |
| applyPending | 14528 | 45 | — | 0190-sliders.js |
| compute | 14573 | 98 | — | 0190-sliders.js |
| autoView | 14671 | 50 | — | 0190-sliders.js |
| ctlRoom | 14722 | 4 | — | 0190-sliders.js |
| withoutRoom | 14727 | 5 | — | 0190-sliders.js |
| gifRoom | 14733 | 5 | — | 0190-sliders.js |
| niceStep | 14738 | 6 | — | 0190-sliders.js |
| fmt | 14745 | 7 | — | 0190-sliders.js |
| gridValues | 14754 | 8 | — | 0190-sliders.js |
| viewOk | 14763 | 4 | — | 0190-sliders.js |
| draw | 14767 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14878 | 27 | — | 0190-sliders.js |
| shortValue | 14907 | 10 | — | 0190-sliders.js |
| zoom | 14917 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14948 | 134 | — | 0190-sliders.js |
| showPoint | 15082 | 22 | — | 0190-sliders.js |
| setItems | 15105 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15137 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15185 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15186 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15191 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15207 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15211 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15212 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15227 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15256 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15266 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15291 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15352 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15357 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15358 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15360 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15364 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15375 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15386 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15396 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15422 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15440 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15464 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15476 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15485 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15488 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15498 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15518 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15541 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15549 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15551 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15565 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15591 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15593 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15599 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15614 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15624 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15644 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15667 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15673 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15680 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15702 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15733 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15739 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15749 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15781 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15801 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15803 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15813 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15831 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15840 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15856 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15868 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15881 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15883 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15888 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15894 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15895 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15897 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15898 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15905 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 15915 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 15923 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 15975 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 15980 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 15988 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16003 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16035 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16103 | 62 | — | 0230-area.js |
| syncAreaBox | 16166 | 8 | — | 0230-area.js |
| setAreaOpen | 16176 | 11 | — | 0230-area.js |
| revToggled | 16189 | 11 | — | 0230-area.js |
| revFailed | 16208 | 6 | — | 0230-area.js |
| revLit | 16214 | 1 | — | 0230-area.js |
| revTo3d | 16215 | 25 | — | 0230-area.js |
| revHint | 16242 | 13 | — | 0230-area.js |
| revReady | 16257 | 7 | — | 0230-area.js |
| buildShapes | 16268 | 27 | — | 0230-area.js |
| buildShapes2d | 16295 | 1 | — | 0230-area.js |
| drawShape2d | 16298 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16310 | 23 | — | 0230-area.js |
| areaG | 16333 | 1 | — | 0230-area.js |
| areaTyped | 16337 | 1 | — | 0230-area.js |
| areaPairChanged | 16338 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16410 | 16 | — | 0230-area.js |
| findCrossings | 16430 | 44 | — | 0230-area.js |
| crossingsOver | 16477 | 12 | — | 0230-area.js |
| niceNumber | 16491 | 14 | — | 0230-area.js |
| short | 16505 | 1 | — | 0230-area.js |
| splitRoots | 16507 | 8 | — | 0230-area.js |
| computeArea | 16518 | 11 | — | 0230-area.js |
| areaNotDrawn | 16530 | 10 | — | 0230-area.js |
| areaKey | 16541 | 4 | — | 0230-area.js |
| showAreaMode | 16545 | 7 | — | 0230-area.js |
| setAreaMode | 16552 | 11 | — | 0230-area.js |
| revealArea | 16564 | 9 | — | 0230-area.js |
| computeAreaOnly | 16574 | 95 | — | 0230-area.js |
| seriesY | 16671 | 11 | — | 0230-area.js |
| drawArea | 16682 | 88 | — | 0230-area.js |
| fmtK | 16771 | 5 | — | 0230-area.js |
| revState | 16777 | 4 | — | 0230-area.js |
| revUndoable | 16781 | 12 | — | 0230-area.js |
| revRestore | 16793 | 7 | — | 0230-area.js |
| revOpen | 16801 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16820 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16821 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16823 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16828 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16840 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16843 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16856 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16871 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16920 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16927 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 16934 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 16945 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 16968 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 16989 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17003 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17013 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17017 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17072 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17074 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17220 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17247 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17338 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17484 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17516 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17529 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17545 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17546 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17548 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17560 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17573 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17580 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17584 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17595 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17801 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17818 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17984 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18002 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18005 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18029 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18049 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18056 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18081 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18094 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18160 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18273 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18308 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18321 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18351 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18373 | 1 | — | 0260-volume.js |
| shapeTo3d | 18375 | 7 | — | 0260-volume.js |
| buildVolume3d | 18382 | 143 | — | 0260-volume.js |
| volumeAuto | 18527 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18539 | 6 | — | 0260-volume.js |
| drawSphere | 18547 | 26 | — | 0260-volume.js |
| clearVolume | 18574 | 8 | — | 0260-volume.js |
| setVolumeShade | 18584 | 15 | — | 0260-volume.js |
| solidNow | 18607 | 7 | — | 0260-volume.js |
| showSolidValues | 18614 | 17 | — | 0260-volume.js |
| solidRefresh | 18632 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18637 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18644 | 30 | — | 0260-volume.js |
| volumeSetup | 18675 | 10 | — | 0260-volume.js |
| realRegion | 18695 | 10 | — | 0260-volume.js |
| findRealRegion | 18705 | 58 | — | 0260-volume.js |
| signChanges | 18764 | 9 | — | 0260-volume.js |
| polar | 18773 | 1 | — | 0260-volume.js |
| regionExpr | 18776 | 6 | — | 0260-volume.js |
| regionNumeric | 18784 | 10 | — | 0260-volume.js |
| regionDigits | 18795 | 1 | — | 0260-volume.js |
| regionExact | 18801 | 1 | — | 0260-volume.js |
| regionIntegral | 18804 | 8 | — | 0260-volume.js |
| aboutValue | 18813 | 1 | — | 0260-volume.js |
| computeVolume | 18816 | 32 | — | 0260-volume.js |
| encOffer | 18851 | 9 | — | 0260-volume.js |
| computeSurface | 18862 | 71 | — | 0260-volume.js |
| encD | 18956 | 1 | — | 0260-volume.js |
| encGrid | 18958 | 5 | — | 0260-volume.js |
| encParts | 18964 | 22 | — | 0260-volume.js |
| encEdge | 18988 | 14 | — | 0260-volume.js |
| nearSimples | 19003 | 12 | — | 0260-volume.js |
| nearSimple | 19015 | 1 | — | 0260-volume.js |
| shiftSq | 19017 | 1 | — | 0260-volume.js |
| encValues | 19019 | 1 | — | 0260-volume.js |
| encRound | 19021 | 39 | — | 0260-volume.js |
| encRect | 19062 | 33 | — | 0260-volume.js |
| encSum | 19097 | 28 | — | 0260-volume.js |
| encNumeric | 19127 | 6 | — | 0260-volume.js |
| encText | 19134 | 12 | — | 0260-volume.js |
| encExpr | 19148 | 13 | — | 0260-volume.js |
| encIntegral | 19163 | 20 | — | 0260-volume.js |
| encRegion | 19186 | 34 | — | 0260-volume.js |
| computeEnclosed | 19221 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19311 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19312 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19325 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19337 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19358 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19360 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19460 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19533 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19550 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19550 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19552 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19560 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19575 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19583 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19589 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19624 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19634 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19646 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19730 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19736 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19745 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19824 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19826 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19835 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19860 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19891 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19957 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19977 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19990 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20001 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20002 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20008 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20066 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20067 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20067 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20068 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20069 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20070 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20071 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20108 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20122 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20123 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20129 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20153 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20162 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20197 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20204 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20207 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20214 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20232 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20238 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 20264 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20271 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20276 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20277 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20465 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20478 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20528 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20536 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20552 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20586 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20604 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20605 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20612 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20618 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20630 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20635 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20650 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20669 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20690 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20740 | 10 | — | 0290-3d-plot-1.js |
| labText | 20751 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20754 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20755 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20766 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20781 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20786 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20805 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20820 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20849 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20851 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20853 | 1 | — | 0290-3d-plot-1.js |
| digits | 20855 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20865 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20869 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20876 | 29 | — | 0290-3d-plot-1.js |
| digText | 20906 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20915 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20917 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20919 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20923 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20935 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21015 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21024 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21040 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21047 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21220 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21247 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21276 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21297 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21309 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21322 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21335 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21393 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21396 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21425 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21503 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21534 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21575 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21620 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21627 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21633 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21642 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21647 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21653 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21654 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21655 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21659 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21660 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21661 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21669 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21721 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21745 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21802 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21832 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21865 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21889 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21896 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21955 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21962 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22173 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22192 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22235 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22238 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22239 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22241 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22245 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22251 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22366 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22415 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22435 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22570 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22583 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22640 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22761 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22926 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22969 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23170 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23191 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23193 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23204 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23223 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23254 | 1 | — | 0310-3d-plot-3.js |
| pp | 23256 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23259 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23266 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23276 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23283 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23321 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23361 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23369 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23376 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23406 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23408 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23415 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23432 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23446 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23521 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23636 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23706 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23735 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23788 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23813 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23872 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23884 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24136 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24140 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24927 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24940 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24961 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24992 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25212 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25213 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25215 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25224 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25225 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25227 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25230 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25231 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25237 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25248 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25249 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25262 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25295 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25309 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25329 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25352 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25376 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25396 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25413 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25418 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25424 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25438 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25439 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25456 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25482 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25493 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25517 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25530 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25556 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26096 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26102 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26104 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26123 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26181 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26185 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26191 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26199 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26211 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26413 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26475 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26478 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26481 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26482 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26483 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26509 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26516 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26528 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26537 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26557 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26580 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26586 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26590 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26609 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26647 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26691 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26725 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26727 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26728 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26734 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26736 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26748 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26761 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26773 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26784 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26803 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26816 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26838 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26845 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26857 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26862 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26907 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26935 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26950 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26998 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27218 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27243 | 14 | — | 0380-user-definitions.js |
| noteNames | 27258 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27277 | 8 | — | 0380-user-definitions.js |
| noArgument | 27286 | 1 | — | 0380-user-definitions.js |
| savedForm | 27288 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27293 | 30 | — | 0380-user-definitions.js |
| renameDef | 27327 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27338 | 5 | — | 0380-user-definitions.js |
| defsNow | 27344 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27350 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27366 | 1 | — | 0380-user-definitions.js |
| openDefs | 27367 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27522 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27530 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27549 | 9 | — | 0390-exchange-rates.js |
| openRates | 27569 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27604 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27614 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27615 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27624 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27635 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27645 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27689 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27710 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27722 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27735 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27748 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27749 | 28 | — | 0400-history-search-selection.js |
| selKey | 27782 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27783 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27807 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27832 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27840 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27869 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27877 | 12 | — | 0400-history-search-selection.js |
| selMore | 27889 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27962 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27967 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27979 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27980 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27996 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28005 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 28031 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28057 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28071 | 7 | — | 0410-memory-keys.js |
| showMemory | 28078 | 10 | — | 0410-memory-keys.js |
| memOp | 28094 | 18 | memory | 0410-memory-keys.js |
| memRecall | 28112 | 3 | — | 0410-memory-keys.js |
| memAdd | 28117 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 28186 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28203 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28208 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28225 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28235 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 28241 | 5 | — | 0420-what-is-new.js |
| closeNews | 28248 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28249 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28305 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28328 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28329 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28332 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28343 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28345 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28374 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28384 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28389 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28398 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28448 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28450 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28466 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28475 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28484 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28502 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28524 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28542 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28551 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28568 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28571 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28577 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28586 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28596 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28607 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28632 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28636 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28643 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28664 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28665 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28679 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28685 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28691 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28706 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28810 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28817 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28845 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28851 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28860 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28867 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28874 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28876 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28882 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28887 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28892 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28893 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28894 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28903 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28908 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28919 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28926 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28950 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28953 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28970 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29001 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29008 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29011 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29014 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29018 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29029 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29048 | 217 | — | 0440-everyday-calculations.js |
| showTable | 29267 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29285 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29287 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29295 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29298 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29307 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29314 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29321 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29349 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29350 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29354 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29366 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29380 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29442 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29475 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29563 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29576 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29613 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29615 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29617 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29620 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29627 | 1 | — | 0440-everyday-calculations.js |
| grown | 29630 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29632 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29711 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29713 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29752 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29759 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29761 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29762 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29764 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29764 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29766 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29768 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29771 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29775 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29775 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29777 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29778 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29779 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29781 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29783 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29796 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29800 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29801 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29805 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29864 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29874 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29884 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29982 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30056 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30105 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30182 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30222 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30228 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 30286 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30293 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30295 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30315 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30316 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30317 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30319 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30322 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30323 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30369 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30384 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30388 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30394 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30400 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30449 | 4 | — | 0450-conversion.js |
| fuelTo | 30453 | 1 | — | 0450-conversion.js |
| fuelFrom | 30454 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30457 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30476 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30478 | 5 | — | 0460-statistics-1.js |
| statNum | 30484 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30499 | 5 | — | 0460-statistics-1.js |
| statVal | 30508 | 4 | — | 0460-statistics-1.js |
| statPlain | 30520 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30531 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30543 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30555 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30568 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30575 | 4 | — | 0460-statistics-1.js |
| statMedian | 30585 | 1 | — | 0460-statistics-1.js |
| statSum | 30589 | 5 | — | 0460-statistics-1.js |
| statOne | 30595 | 17 | — | 0460-statistics-1.js |
| allSame | 30615 | 1 | — | 0460-statistics-1.js |
| statLine | 30618 | 17 | — | 0460-statistics-1.js |
| statR2 | 30637 | 10 | — | 0460-statistics-1.js |
| statModels | 30648 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30765 | 5 | — | 0460-statistics-1.js |
| noteExpand | 30778 | 21 | — | 0460-statistics-1.js |
| slipKey | 30827 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30829 | 155 | — | 0460-statistics-1.js |
| importDecode | 30999 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31016 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31037 | 7 | — | 0460-statistics-1.js |
| importParse | 31045 | 33 | — | 0460-statistics-1.js |
| importFailText | 31078 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31089 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31104 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31179 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31203 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31209 | 2 | — | 0460-statistics-1.js |
| noteWord | 31213 | 1 | — | 0460-statistics-1.js |
| noteUses | 31215 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31229 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31903 | 9 | — | 0460-statistics-1.js |
| DISTS | 31913 | 7 | — | 0460-statistics-1.js |
| distCheck | 31922 | 7 | — | 0460-statistics-1.js |
| distPdf | 31930 | 14 | — | 0460-statistics-1.js |
| distMoments | 31965 | 7 | — | 0470-statistics-2.js |
| distRange | 31972 | 8 | — | 0470-statistics-2.js |
| distExpr | 31986 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32003 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32046 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32074 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32090 | 8 | — | 0470-statistics-2.js |
| tickNum | 32098 | 1 | — | 0470-statistics-2.js |
| binStep | 32102 | 10 | — | 0470-statistics-2.js |
| statPoly | 32113 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32134 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32136 | 1 | — | 0470-statistics-2.js |
| statsNow | 32142 | 1 | — | 0470-statistics-2.js |
| statsWith | 32149 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32161 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32184 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32198 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32940 | 5 | — | 0470-statistics-2.js |
| convertPane | 32947 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32954 | 224 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33384 | 1 | — | 0480-tools-1.js |
| toolMatches | 33385 | 6 | — | 0480-tools-1.js |
| toolTexts | 33396 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33409 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33418 | 4 | — | 0480-tools-1.js |
| toolMoment | 33427 | 1 | — | 0480-tools-1.js |
| toolCopy | 33428 | 1 | — | 0480-tools-1.js |
| toolKeep | 33429 | 1 | — | 0480-tools-1.js |
| toolMemo | 33431 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33432 | 1 | — | 0480-tools-1.js |
| itApi | 33433 | 8 | — | 0480-tools-1.js |
| loadCAD | 33442 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33448 | 4 | — | 0480-tools-1.js |
| cadApi | 33452 | 12 | — | 0480-tools-1.js |
| openCAD | 33464 | 4 | — | 0480-tools-1.js |
| pickCad | 33470 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33495 | 8 | — | 0480-tools-1.js |
| cadArrived | 33503 | 26 | — | 0480-tools-1.js |
| loadAR | 33530 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33533 | 4 | — | 0480-tools-1.js |
| arApi | 33539 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33546 | 3 | — | 0480-tools-1.js |
| loadTech | 33552 | 4 | — | 0480-tools-1.js |
| jsonOf | 33556 | 1 | — | 0480-tools-1.js |
| techApi | 33557 | 23 | — | 0480-tools-1.js |
| openTech | 33580 | 3 | — | 0480-tools-1.js |
| openToolLine | 33584 | 1 | — | 0480-tools-1.js |
| itKindOf | 33589 | 15 | — | 0480-tools-1.js |
| itWork | 33604 | 4 | — | 0480-tools-1.js |
| itPreview | 33609 | 8 | — | 0480-tools-1.js |
| itCommit | 33618 | 11 | — | 0480-tools-1.js |
| updateItBand | 33632 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33648 | 3 | — | 0480-tools-1.js |
| useTool | 33651 | 11 | — | 0480-tools-1.js |
| toolRow | 33662 | 5 | — | 0480-tools-1.js |
| openTools | 33667 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33733 | 2 | — | 0480-tools-1.js |
| PV | 33736 | 23 | — | 0480-tools-1.js |
| PHYS | 33761 | 144 | — | 0480-tools-1.js |
| sigDigits | 33906 | 8 | — | 0480-tools-1.js |
| sigRound | 33916 | 13 | — | 0480-tools-1.js |
| unitShow | 33930 | 1 | — | 0480-tools-1.js |
| supNum | 33931 | 1 | — | 0480-tools-1.js |
| unitDim | 33934 | 8 | — | 0480-tools-1.js |
| closedExpr | 33945 | 1 | — | 0480-tools-1.js |
| physValue | 33946 | 16 | — | 0480-tools-1.js |
| physParse | 33963 | 6 | — | 0480-tools-1.js |
| physSolve | 33970 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 34012 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34209 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34210 | 1 | — | 0480-tools-1.js |
| prRng | 34213 | 5 | — | 0480-tools-1.js |
| prGcd | 34218 | 1 | — | 0480-tools-1.js |
| prQ | 34219 | 1 | — | 0480-tools-1.js |
| prQtext | 34220 | 1 | — | 0480-tools-1.js |
| prPoly | 34223 | 9 | — | 0480-tools-1.js |
| prMake | 34233 | 75 | — | 0480-tools-1.js |
| prSteps | 34309 | 1 | — | 0480-tools-1.js |
| prAsk | 34310 | 6 | — | 0480-tools-1.js |
| prAnswer | 34317 | 8 | — | 0480-tools-1.js |
| prParts | 34326 | 7 | — | 0480-tools-1.js |
| prJudge | 34334 | 23 | — | 0480-tools-1.js |
| prHint | 34358 | 11 | — | 0480-tools-1.js |
| prRedo | 34369 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34370 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34371 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34375 | 2 | — | 0480-tools-1.js |
| prIsIT | 34377 | 1 | — | 0480-tools-1.js |
| prSub | 34378 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34379 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34380 | 76 | — | 0480-tools-1.js |
| prAskIT | 34456 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34482 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34494 | 18 | — | 0480-tools-1.js |
| prHintIT | 34513 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34541 | 32 | — | 0480-tools-1.js |
| itGoName | 34689 | 6 | — | 0490-tools-2.js |
| itGo | 34695 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34700 | 23 | — | 0490-tools-2.js |
| openITIndex | 34723 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34737 | 13 | — | 0490-tools-2.js |
| prPrint | 34750 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 34760 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34870 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34954 | 1 | — | 0490-tools-2.js |
| cardOf | 34963 | 1 | — | 0490-tools-2.js |
| levelName | 34964 | 1 | — | 0490-tools-2.js |
| openLearn | 34965 | 30 | — | 0490-tools-2.js |
| cardGraph | 34996 | 37 | — | 0490-tools-2.js |
| cardExample | 35037 | 18 | — | 0490-tools-2.js |
| cardSection | 35055 | 1 | — | 0490-tools-2.js |
| symLearned | 35072 | 1 | — | 0490-tools-2.js |
| symDictInto | 35073 | 25 | — | 0490-tools-2.js |
| symExample | 35102 | 7 | — | 0490-tools-2.js |
| symSlider | 35110 | 28 | — | 0490-tools-2.js |
| openSymCard | 35139 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35166 | 33 | — | 0490-tools-2.js |
| openCard | 35200 | 34 | — | 0490-tools-2.js |
| autoArgs | 35235 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35236 | 27 | — | 0490-tools-2.js |
| keyWhere | 35267 | 8 | — | 0490-tools-2.js |
| howShown | 35275 | 1 | — | 0490-tools-2.js |
| howGo | 35276 | 1 | — | 0490-tools-2.js |
| howRow | 35277 | 9 | — | 0490-tools-2.js |
| cardForLine | 35287 | 24 | — | 0490-tools-2.js |
| cardKeys | 35312 | 1 | — | 0490-tools-2.js |
| cardHow | 35317 | 7 | — | 0490-tools-2.js |
| lsE | 35325 | 1 | — | 0490-tools-2.js |
| lsS | 35326 | 1 | — | 0490-tools-2.js |
| ownText | 35328 | 1 | — | 0490-tools-2.js |
| lessonFill | 35339 | 10 | — | 0490-tools-2.js |
| prHow | 35351 | 1 | — | 0490-tools-2.js |
| unitSheet | 35354 | 10 | — | 0490-tools-2.js |
| newestLine | 35367 | 1 | — | 0490-tools-2.js |
| openToolId | 35368 | 1 | — | 0490-tools-2.js |
| open3dTry | 35369 | 7 | — | 0490-tools-2.js |
| needLine | 35376 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35377 | 36 | — | 0490-tools-2.js |
| openAppCard | 35413 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35432 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35437 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35445 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35457 | 8 | — | 0500-lists.js |
| openLists | 35465 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35489 | 2 | — | 0510-result-actions.js |
| copyActs | 35491 | 1 | — | 0510-result-actions.js |
| valueSheet | 35492 | 6 | — | 0510-result-actions.js |
| resultSheet | 35506 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35519 | 7 | — | 0510-result-actions.js |
| keepResult | 35533 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35707 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35915 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35957 | 1 | — | 0520-settings.js |
| updateChips | 35958 | 12 | — | 0520-settings.js |
| fitBar | 35978 | 6 | — | 0520-settings.js |
| fitEntry | 36003 | 26 | — | 0520-settings.js |
| fieldInSight | 36031 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36041 | 10 | — | 0520-settings.js |
| precisionOther | 36052 | 6 | — | 0520-settings.js |
| cycle | 36058 | 7 | — | 0520-settings.js |
| quickNow | 36069 | 1 | — | 0520-settings.js |
| quickSheet | 36070 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36092 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36114 | 5 | — | 0530-about.js |
| shareApp | 36120 | 6 | — | 0530-about.js |
| sendFeedback | 36128 | 9 | — | 0530-about.js |
| openAbout | 36137 | 51 | — | 0530-about.js |
| loadLicenses | 36189 | 10 | — | 0530-about.js |
| openLicenses | 36199 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36228 | 1 | — | 0540-pro.js |
| proPrompt | 36234 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36271 | 5 | — | 0540-pro.js |
| openTerms | 36279 | 1 | — | 0540-pro.js |
| cautionLine | 36285 | 4 | — | 0540-pro.js |
| joinSentences | 36290 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36295 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36307 | 1 | — | 0540-pro.js |
| PRO_LINE | 36309 | 24 | — | 0540-pro.js |
| PRO_INFO | 36334 | 32 | — | 0540-pro.js |
| proFeatures | 36370 | 7 | — | 0540-pro.js |
| proIco | 36400 | 6 | — | 0540-pro.js |
| freeFeatures | 36407 | 6 | — | 0540-pro.js |
| openPro | 36413 | 7 | — | 0540-pro.js |
| proStrip | 36424 | 18 | — | 0540-pro.js |
| fillPro | 36442 | 78 | — | 0540-pro.js |
| buyPro | 36520 | 4 | — | 0540-pro.js |
| restorePro | 36524 | 5 | — | 0540-pro.js |
| proChanged | 36530 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36546 | 30 | — | 0550-export.js |
| plainNumber | 36581 | 4 | — | 0550-export.js |
| clearHistImport | 36593 | 4 | histImport | 0550-export.js |
| importHistory | 36597 | 6 | histImport | 0550-export.js |
| csvContext | 36618 | 6 | — | 0550-export.js |
| readContext | 36624 | 13 | — | 0550-export.js |
| mapSnapshot | 36637 | 1 | — | 0550-export.js |
| fitFormOk | 36642 | 1 | — | 0550-export.js |
| histArith | 36643 | 1 | — | 0550-export.js |
| histValueOk | 36644 | 1 | — | 0550-export.js |
| saysExact | 36647 | 1 | — | 0550-export.js |
| keptValueOk | 36648 | 1 | — | 0550-export.js |
| histDec | 36656 | 1 | — | 0550-export.js |
| histKindCell | 36664 | 1 | — | 0550-export.js |
| histValueCell | 36672 | 1 | — | 0550-export.js |
| histSolFits | 36675 | 9 | — | 0550-export.js |
| histValueFits | 36687 | 21 | — | 0550-export.js |
| histToolFromFile | 36712 | 15 | — | 0550-export.js |
| exprForm | 36731 | 1 | — | 0550-export.js |
| histKeyExpr | 36732 | 1 | — | 0550-export.js |
| histFromComma | 36734 | 7 | — | 0550-export.js |
| histFromFile | 36745 | 6 | — | 0550-export.js |
| histExprFromFile | 36754 | 4 | — | 0550-export.js |
| histMinute | 36760 | 1 | — | 0550-export.js |
| histFileSame | 36773 | 23 | — | 0550-export.js |
| histAnswerKey | 36799 | 6 | — | 0550-export.js |
| histSameLine | 36808 | 2 | — | 0550-export.js |
| renumberRead | 36814 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36829 | 6 | — | 0550-export.js |
| parseHistoryFile | 36836 | 94 | — | 0550-export.js |
| histCsvKey | 36955 | 1 | — | 0550-export.js |
| readHistoryFile | 36964 | 85 | histPinned | 0550-export.js |
| historyFileText | 37053 | 1 | — | 0550-export.js |
| exportHistory | 37056 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37087 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37092 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37100 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37110 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37116 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37125 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37143 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37173 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37196 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37203 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37240 | 7 | — | 0570-back-pause.js |
| resetKeys | 37251 | 5 | — | 0570-back-pause.js |
| resetSheet | 37256 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37281 | 12 | — | 0570-back-pause.js |
| undoReady | 37295 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37299 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37301 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37304 | 7 | — | 0570-back-pause.js |
| resetAll | 37311 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37341 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37350 | 23 | — | 0570-back-pause.js |
| defsOf | 37373 | 1 | — | 0570-back-pause.js |
| namesGone | 37375 | 10 | — | 0570-back-pause.js |
| putBackLater | 37388 | 7 | — | 0570-back-pause.js |
| lostSheet | 37397 | 10 | — | 0570-back-pause.js |
| resetUndo | 37407 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37468 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37477 | 4 | — | 0570-back-pause.js |
| plainObj | 37481 | 1 | — | 0570-back-pause.js |
| keptInner | 37483 | 1 | — | 0570-back-pause.js |
| nameOk | 37485 | 1 | — | 0570-back-pause.js |
| textOk | 37486 | 1 | — | 0570-back-pause.js |
| defVarOk | 37487 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37488 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37491 | 2 | — | 0570-back-pause.js |
| backupValue | 37494 | 57 | — | 0570-back-pause.js |
| backupCheck | 37554 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37603 | 4 | — | 0570-back-pause.js |
| utf8Size | 37628 | 10 | — | 0570-back-pause.js |
| megabytes | 37638 | 1 | — | 0570-back-pause.js |
| groupedInt | 37639 | 1 | — | 0570-back-pause.js |
| backupOver | 37641 | 35 | — | 0570-back-pause.js |
| backupData | 37677 | 24 | — | 0570-back-pause.js |
| backupExport | 37701 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 37738 | 12 | — | 0570-back-pause.js |
| backupImportPick | 37752 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 37770 | 13 | — | 0570-back-pause.js |
| backupArrived | 37784 | 7 | — | 0570-back-pause.js |
| backupSheet | 37792 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37822 | 1 | — | 0570-back-pause.js |
| defineEach | 37824 | 13 | — | 0570-back-pause.js |
| backupApply | 37837 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37888 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37889 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37922 | 3 | — | 0580-boot.js |
| activeSkin | 37925 | 1 | — | 0580-boot.js |
| skinFace | 37927 | 6 | — | 0580-boot.js |
| openSettingAt | 37934 | 8 | — | 0580-boot.js |
| openThemes | 37943 | 5 | — | 0580-boot.js |
| closeSkinTip | 37953 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37954 | 21 | skinTip | 0580-boot.js |
| tellBars | 37978 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37988 | 7 | — | 0580-boot.js |
| addKeyHint | 37996 | 4 | — | 0580-boot.js |
| syncKeyHints | 38000 | 6 | — | 0580-boot.js |
| fitKeyHints | 38008 | 13 | — | 0580-boot.js |
| applyTheme | 38022 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38053 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38078 | 19 | — | 0580-boot.js |
| chooseLanguage | 38100 | 5 | — | 0580-boot.js |
| langAutoLabel | 38106 | 5 | — | 0580-boot.js |
| langAutoNote | 38111 | 1 | — | 0580-boot.js |
| setLanguage | 38112 | 25 | — | 0580-boot.js |
| boot | 38161 | 29 | — | 0580-boot.js |
| startupMark | 38195 | 8 | — | 0580-boot.js |
| startEngine | 38203 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
